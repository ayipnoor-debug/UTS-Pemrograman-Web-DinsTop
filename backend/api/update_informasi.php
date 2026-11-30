<?php
header("Content-Type: application/json; charset=UTF-8");
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: PUT");
header("Access-Control-Allow-Headers: Content-Type");

require_once __DIR__ . "/../config/db.php";

if ($_SERVER["REQUEST_METHOD"] !== "PUT") {
    http_response_code(405);
    echo json_encode([
        "success" => false,
        "message" => "Metode request tidak diizinkan. Gunakan PUT."
    ]);
    exit;
}

$input = json_decode(file_get_contents("php://input"), true);
if (!is_array($input)) {
    $input = [];
}

$id = (int) ($input["id"] ?? 0);
$judul = trim($input["judul"] ?? "");
$kategori = trim($input["kategori"] ?? "");
$tanggal = trim($input["tanggal"] ?? "");
$tag_singkat = trim($input["tag_singkat"] ?? "");
$ringkasan = trim($input["ringkasan"] ?? "");
$konten = trim($input["konten"] ?? "");
$keunggulan = trim($input["keunggulan"] ?? "");

if ($id <= 0 || $judul === "" || $kategori === "" || $ringkasan === "" || $konten === "") {
    http_response_code(400);
    echo json_encode([
        "success" => false,
        "message" => "ID, judul, kategori, ringkasan, dan konten wajib diisi."
    ]);
    exit;
}

try {
    $sql = "UPDATE informasi
            SET judul = :judul,
                kategori = :kategori,
                tanggal = :tanggal,
                tag_singkat = :tag_singkat,
                ringkasan = :ringkasan,
                konten = :konten,
                keunggulan = :keunggulan
            WHERE id = :id";
    $stmt = $pdo->prepare($sql);
    $stmt->execute([
        ":id" => $id,
        ":judul" => $judul,
        ":kategori" => $kategori,
        ":tanggal" => $tanggal,
        ":tag_singkat" => $tag_singkat,
        ":ringkasan" => $ringkasan,
        ":konten" => $konten,
        ":keunggulan" => $keunggulan
    ]);

    if ($stmt->rowCount() > 0) {
        echo json_encode([
            "success" => true,
            "message" => "Data informasi berhasil diperbarui.",
            "data" => [
                "id" => $id,
                "judul" => $judul,
                "kategori" => $kategori,
                "tanggal" => $tanggal,
                "tag_singkat" => $tag_singkat,
                "ringkasan" => $ringkasan,
                "konten" => $konten,
                "keunggulan" => $keunggulan
            ]
        ]);
    } else {
        echo json_encode([
            "success" => false,
            "message" => "Tidak ada perubahan data atau ID tidak ditemukan."
        ]);
    }
} catch (PDOException $e) {
    http_response_code(500);
    echo json_encode([
        "success" => false,
        "message" => "Gagal memperbarui data: " . $e->getMessage()
    ]);
}
?>