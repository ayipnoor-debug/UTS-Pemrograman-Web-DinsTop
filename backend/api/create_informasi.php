<?php
header("Content-Type: application/json; charset=UTF-8");
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: POST");
header("Access-Control-Allow-Headers: Content-Type");

require_once __DIR__ . "/../config/db.php";

if ($_SERVER["REQUEST_METHOD"] !== "POST") {
    http_response_code(405);
    echo json_encode([
        "success" => false,
        "message" => "Metode request tidak diizinkan. Gunakan POST."
    ]);
    exit;
}

$input = json_decode(file_get_contents("php://input"), true);
if (!is_array($input)) {
    $input = $_POST;
}

$judul = trim($input["judul"] ?? "");
$kategori = trim($input["kategori"] ?? "");
$tanggal = trim($input["tanggal"] ?? "");
$tag_singkat = trim($input["tag_singkat"] ?? "");
$ringkasan = trim($input["ringkasan"] ?? "");
$konten = trim($input["konten"] ?? "");
$keunggulan = trim($input["keunggulan"] ?? "");

if ($judul === "" || $kategori === "" || $ringkasan === "" || $konten === "") {
    http_response_code(400);
    echo json_encode([
        "success" => false,
        "message" => "Field judul, kategori, ringkasan, dan konten wajib diisi."
    ]);
    exit;
}

try {
    $sql = "INSERT INTO informasi (judul, kategori, tanggal, tag_singkat, ringkasan, konten, keunggulan)
            VALUES (:judul, :kategori, :tanggal, :tag_singkat, :ringkasan, :konten, :keunggulan)";
    $stmt = $pdo->prepare($sql);
    $stmt->execute([
        ":judul" => $judul,
        ":kategori" => $kategori,
        ":tanggal" => $tanggal,
        ":tag_singkat" => $tag_singkat,
        ":ringkasan" => $ringkasan,
        ":konten" => $konten,
        ":keunggulan" => $keunggulan
    ]);

    $newId = (int) $pdo->lastInsertId();

    http_response_code(201);
    echo json_encode([
        "success" => true,
        "message" => "Informasi baru berhasil ditambahkan.",
        "data" => [
            "id" => $newId,
            "judul" => $judul,
            "kategori" => $kategori,
            "tanggal" => $tanggal,
            "tag_singkat" => $tag_singkat,
            "ringkasan" => $ringkasan,
            "konten" => $konten,
            "keunggulan" => $keunggulan
        ]
    ]);
} catch (PDOException $e) {
    http_response_code(500);
    echo json_encode([
        "success" => false,
        "message" => "Gagal menyimpan informasi: " . $e->getMessage()
    ]);
}
?>