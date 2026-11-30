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

// Percabangan if untuk validasi panjang nama_user (maks 50 sesuai struktur tabel)
if (strlen($namaUser) > 50) {
    echo json_encode([
        "success" => false,
        "message" => "Nama user maksimal 50 karakter."
    ]);
    exit;
}

// Percabangan if untuk validasi panjang password (maks 100 sesuai update kolom Anda)
if (strlen($password) < 4 || strlen($password) > 100) {
    echo json_encode([
        "success" => false,
        "message" => "Password minimal 4 karakter dan maksimal 100 karakter."
    ]);
    exit;
}

// Cek apakah nama_user sudah terdaftar di tabel `user`
$checkSql = "SELECT id_user FROM `user` WHERE nama_user = :nama_user LIMIT 1";
$checkStmt = $pdo->prepare($checkSql);
$checkStmt->execute([":nama_user" => $namaUser]);

if ($checkStmt->fetch()) {
    echo json_encode([
        "success" => false,
        "message" => "Nama user sudah digunakan. Silakan pilih nama user lain."
    ]);
    exit;
}

$hashedPassword = password_hash($password, PASSWORD_DEFAULT);

$insertSql = "INSERT INTO `user` (nama_user, password) VALUES (:nama_user, :password)";
$insertStmt = $pdo->prepare($insertSql);
$isInserted = $insertStmt->execute([
    ":nama_user" => $namaUser,
    ":password" => $hashedPassword
]);

// Percabangan if untuk memastikan penyimpanan ke database berhasil
if ($isInserted) {
    echo json_encode([
        "success" => true,
        "message" => "Registrasi berhasil! Mengalihkan ke halaman Login..."
    ]);
} else {
    http_response_code(500);
    echo json_encode([
        "success" => false,
        "message" => "Gagal menyimpan data registrasi ke database."
    ]);
}