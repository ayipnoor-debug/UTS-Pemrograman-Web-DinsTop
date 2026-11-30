<?php
header("Content-Type: application/json; charset=UTF-8");
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET");

require_once __DIR__ . "/../config/db.php";

if ($_SERVER["REQUEST_METHOD"] !== "GET") {
    http_response_code(405);
    echo json_encode([
        "success" => false,
        "message" => "Metode request tidak diizinkan. Gunakan GET."
    ]);
    exit;
}

try {
    if (isset($_GET["id"]) && $_GET["id"] !== "") {
        $id = (int) $_GET["id"];
        $stmt = $pdo->prepare("SELECT * FROM informasi WHERE id = :id");
        $stmt->execute([":id" => $id]);
        $row = $stmt->fetch();

        if ($row) {
            echo json_encode([
                "success" => true,
                "message" => "Detail informasi ditemukan.",
                "data" => $row
            ]);
        } else {
            http_response_code(404);
            echo json_encode([
                "success" => false,
                "message" => "Data informasi dengan ID tersebut tidak ditemukan."
            ]);
        }
    } else {
        $stmt = $pdo->query("SELECT * FROM informasi ORDER BY id ASC");
        $data = $stmt->fetchAll();

        echo json_encode([
            "success" => true,
            "message" => "Daftar informasi perusahaan Din's Top berhasil diambil.",
            "total" => count($data),
            "data" => $data
        ]);
    }
} catch (PDOException $e) {
    http_response_code(500);
    echo json_encode([
        "success" => false,
        "message" => "Gagal membaca data informasi: " . $e->getMessage()
    ]);
}
?>