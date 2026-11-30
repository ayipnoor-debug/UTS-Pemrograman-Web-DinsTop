<?php
require_once __DIR__ . "/../config/db.php";

if ($_SERVER["REQUEST_METHOD"] !== "POST") {
    http_response_code(405);
    echo json_encode([
        "success" => false,
        "message" => "Metode request tidak diizinkan."
    ]);
    exit;
}

$rawInput = file_get_contents("php://input");
$data = json_decode($rawInput, true);

$namaUser = isset($data["nama_user"]) ? trim($data["nama_user"]) : "";
$password = isset($data["password"]) ? $data["password"] : "";

// Percabangan if untuk validasi input kosong
if ($namaUser === "" || $password === "") {
    echo json_encode([
        "success" => false,
        "message" => "Nama user dan password wajib diisi."
    ]);
    exit;
}

$sql = "SELECT id_user, nama_user, password FROM `user` WHERE nama_user = :nama_user LIMIT 1";
$stmt = $pdo->prepare($sql);
$stmt->execute([":nama_user" => $namaUser]);
$userData = $stmt->fetch();

// Percabangan if untuk memverifikasi data pengguna dan password
if ($userData) {
    $dbPassword = $userData["password"];
    $isValid = password_verify($password, $dbPassword) || ($password === $dbPassword);

    if ($isValid) {
        echo json_encode([
            "success" => true,
            "message" => "Login berhasil! Mengalihkan ke Menu Utama...",
            "user" => [
                "id_user" => $userData["id_user"],
                "nama_user" => $userData["nama_user"]
            ]
        ]);
        exit;
    }
}

echo json_encode([
    "success" => false,
    "message" => "Nama user atau password tidak sesuai."
]);