# Tugas Hari 18 - Bootcamp Sanbercode - API Automation using Cypress (Reqres.in)

Project ini berisi automation testing API menggunakan [Cypress](https://www.cypress.io/) dengan endpoint publik [Reqres.in](https://reqres.in/).  
Buatlah automation API menggunakan cypress pada website https://reqres.in/ minimal 7 request, ditambah beberapa negative test case untuk melengkapi skenario.

---

## 🔧 Instalasi & Menjalankan Test
1. Clone repository ini:
   ```bash
   git clone https://github.com/username/nama-repo.git
   cd nama-repo
2. Install dependencies:
   ```bash
   npm install
3. Jalankan Cypress:
   ```bash
   npx cypress open

---

📑 Daftar Test Case
| No | Endpoint            | Method | Deskripsi                         | Expected Status |
| -- | ------------------- | ------ | --------------------------------- | --------------- |
| 1  | `/api/users?page=2` | GET    | Ambil list users halaman 2        | 200 OK          |
| 2  | `/api/users/2`      | GET    | Ambil data user dengan ID 2       | 200 OK          |
| 3  | `/api/register`     | POST   | Register user dengan data valid   | 200 OK          |
| 4  | `/api/login`        | POST   | Login user dengan data valid      | 200 OK          |
| 5  | `/api/users/2`      | PUT    | Update data user (full update)    | 200 OK          |
| 6  | `/api/users/2`      | PATCH  | Update data user (partial update) | 200 OK          |
| 7  | `/api/users/2`      | DELETE | Hapus user dengan ID 2            | 204 No Content  |
| 8  | `/api/register`     | POST   | Register user tanpa password      | 400 Bad Request |
| 9  | `/api/login`        | POST   | Login user tanpa password         | 400 Bad Request |


<img width="1366" height="720" alt="image" src="https://github.com/user-attachments/assets/98cc865e-8e13-48b4-bd4c-b8089d1a7c96" />

<img width="1366" height="720" alt="image" src="https://github.com/user-attachments/assets/518453da-4fb3-4b1b-b3f1-0c591712e175" />

<img width="1364" height="10200" alt="image" src="https://github.com/user-attachments/assets/2dc83e1a-d3b1-44aa-8c70-2d6f4975cdd6" />



---

📂 Struktur Folder
```arduino
cypress/
 └── e2e/
      └── api-automation.cy.js   # File test utama
cypress.config.js                # Konfigurasi Cypress
package.json

````

---

✨ Catatan
---
API menggunakan endpoint publik Reqres.in sehingga data akan selalu dummy.
Negative test case ditambahkan untuk memastikan error handling berjalan sesuai dokumentasi.
