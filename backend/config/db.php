<?php
header("Content-Type: application/json; charset=UTF-8");

$host     = trim(getenv("TIDB_HOST") ?: "localhost");
$port     = trim(getenv("TIDB_PORT") ?: "3306");
$dbname   = trim(getenv("TIDB_DATABASE") ?: "pt_dinstop");
$username = trim(getenv("TIDB_USER") ?: "root");
$password = trim(getenv("TIDB_PASSWORD") ?: "", "\r\n");


$dsn = "mysql:host={$host};port={$port};dbname={$dbname};charset=utf8mb4";

$options = [
    PDO::ATTR_ERRMODE            => PDO::ERRMODE_EXCEPTION,
    PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
    PDO::ATTR_EMULATE_PREPARES   => false,
];

// Aktifkan SSL otomatis saat konek ke TiDB Cloud (bukan localhost/127.0.0.1)
if (!in_array($host, ["localhost", "127.0.0.1"], true)) {
    $caPath = "/etc/ssl/certs/ca-certificates.crt";
    if (file_exists($caPath)) {
        $options[PDO::MYSQL_ATTR_SSL_CA] = $caPath;
    }
    $options[PDO::MYSQL_ATTR_SSL_VERIFY_SERVER_CERT] = false;
}

try {
    $pdo = new PDO($dsn, $username, $password, $options);
} catch (PDOException $e) {
    http_response_code(500);
    echo json_encode([
        "success" => false,
        "message" => "Koneksi database gagal: " . $e->getMessage()
    ]);
    exit;
}
