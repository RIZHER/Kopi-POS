<?php

namespace App\Services\User;

use App\Repositories\User\UserRepositoryInterface;
use Illuminate\Support\Facades\Hash;
use Exception;

class UserServiceImplement implements UserServiceInterface
{
    /*
        Pada bagian implement ini kita akan membuat logic dari setiap fungsi
        yang sudah kita buat pada interface tadi
    */

    protected $userRepo;

    // Inject Repository Interface (Bukan Class Implementasinya langsung)
    public function __construct(UserRepositoryInterface $userRepo)
    {
        $this->userRepo = $userRepo;
    }

    // Fungsi untuk mengambil semua data user dari repository
    public function getAllUsers($perPage = 10, $search = null)
    {
        return $this->userRepo->getAll($perPage, $search);
    }

    // Fungsi untuk mengambil user dengan id tertentu dari repository
    public function getUserById($id)
    {
        return $this->userRepo->getById($id);
    }

    // Fungsi untuk membuat user baru ke repository
    public function createUser(array $data)
    {
        // Ubah nilai password dengan hasil hassing password agar terenkripsi
        $data['password'] = Hash::make($data['password']);
        $data['created_at'] = now();
        $data['updated_at'] = now();

        try{
            // Mengirim data ke repository agar bisa di eksekusi ke db
            return $this->userRepo->create($data);
        }catch(Exception $e){
            // Tampilkan pesan error untuk mempermudah debugging
            throw new Exception("Gagal membuat user: ". $e->getMessage());
        }
    }

    // Fungsi untuk melakukan update data user ke repository
    public function updateUser($id, array $data)
    {
        // Cek apakah password berisi data atau tidak
        // Jika kosong keluarkan dari array agar tidak diubah di db
        if(empty($data['password'])){
            // Mengeluarkan password dari array
            unset($data['password']);
        }else{
            //Lakukan hassing data password saat dikirim ke db
            $data['password'] = Hash::make($data['password']);
        }

        // Isikan data update_at dengan waktu sekarang saat data diubah
        $data['updated_at'] = now();

        try{
            // Mengirim data ke repository agar bisa di eksekusi ke db
            return $this->userRepo->update($id, $data);
        }catch(Exception $e){
            // Tampilkan pesan error untuk mempermudah debugging
            throw new Exception("Gagal update user: ". $e->getMessage());
        }
    }

    // Fungsi untuk menghapus user ke repository
    public function deleteUser($id){
        try{
            // Mengirim data ke repository agar bisa di eksekusi ke db
            return $this->userRepo->delete($id);
        }catch(Exception $e){
            // Tampilkan pesan error untuk mempermudah debugging
            throw new Exception("Gagal menghapus user");
        }
    }
}
