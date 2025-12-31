// main.js
import { tong, hieu, tich, thuong } from './math.js';
let buttons = document.querySelectorAll("button");
buttons.forEach((i) => {
  i.addEventListener("click", () => {
    if (i.id === "cau8") {
      console.log(tong(2, 3));  
      console.log(hieu(5, 2));  
      console.log(tich(2, 3));  
      console.log(thuong(6, 2)); 
    }
    else if (i.id === "cau9"){
        const dataJSON = `{
        "name": "Lê Văn A",
        "age": 20,
        "email": "levana@gmail.com",
        "address": {
            "street": "Số 123, đường ABC",
            "city": "Hà Nội",
            "country": "Việt Nam"
        }
        }`;
        const data = JSON.parse(dataJSON);
        const name = data.name;
        const email = data.email;
        const city = data.address.city;
        console.log("Name:", name); 
        console.log("Email:", email);
        console.log("City:", city);   
    }
    else if( i.id === "cau10") {
        const dataJSON = `
        [
            {
            "name": "Lê Văn A",
            "age": 30,
            "skills": ["JavaScript", "HTML", "CSS"]
            },
            {
            "name": "Nguyễn Thị B",
            "age": 25,
            "skills": ["Python", "Java", "C++"]
            },
            {
            "name": "Đỗ Văn C",
            "age": 35,
            "skills": ["Ruby", "PHP", "SQL"]
            }
        ]
        `;
        const data = JSON.parse(dataJSON);
        const names = [];
        for (let i = 0; i < data.length; i++) {
        names.push(data[i].name);
        }
        console.log(names);
    }
    else if (i.id === "cau11"){
        const ordersJSON = `
        [
            {
            "id": 1,
            "items": [
                { "productId": 1, "quantity": 2 },
                { "productId": 2, "quantity": 1 }
            ]
            },
            {
            "id": 2,
            "items": [
                { "productId": 3, "quantity": 3 }
            ]
            }
        ]
        `;
        const productsJSON = `
        [
            { "id": 1, "name": "iPhone 12", "price": 1200 },
            { "id": 2, "name": "Samsung Galaxy S21", "price": 1000 },
            { "id": 3, "name": "Google Pixel 5", "price": 900 }
        ]
        `;
        const danhSachDonHang = JSON.parse(ordersJSON);
        const danhSachSanPham = JSON.parse(productsJSON);
        function tinhTongDonHang(idDH) {
            let donHangCanTim = "";
            for (let i = 0; i < danhSachDonHang.length; i++) {
                if (danhSachDonHang[i].id === idDH) {
                donHangCanTim = danhSachDonHang[i];
                break;
                }
            }
            if (!donHangCanTim) {
                return "Không tìm thấy đơn hàng.";
            }
            let tongTien = 0;
            for (let i = 0; i < donHangCanTim.items.length; i++) {
                const matHang = donHangCanTim.items[i];
                let sanPhamTuongUng = "";
                for (let j = 0; j < danhSachSanPham.length; j++) {
                if (danhSachSanPham[j].id === matHang.productId) {
                    sanPhamTuongUng = danhSachSanPham[j];
                    break;
                }
                }
                if (sanPhamTuongUng) {
                tongTien += sanPhamTuongUng.price * matHang.quantity;
                }
            }

            return tongTien;
        }
        console.log(tinhTongDonHang(1));
        console.log(tinhTongDonHang(2)); 
        console.log(tinhTongDonHang(3)); 
    }
    else if (i.id === "cau12"){
        let productsJSON = `
        [
            { "id": 1, "name": "iPhone 12", "price": 1200 },
            { "id": 2, "name": "Samsung Galaxy S21", "price": 1000 },
            { "id": 3, "name": "Google Pixel 5", "price": 900 }
        ]
        `;
        let danhSachSanPham = JSON.parse(productsJSON);
        function xoaSanPham(idSanPham) {
        let timThay = false;
        for (let i = 0; i < danhSachSanPham.length; i++) {
            if (danhSachSanPham[i].id === idSanPham) {
            danhSachSanPham.splice(i, 1);
            timThay = true;
            console.log(`Đã xóa sản phẩm có id ${idSanPham}`);
            break;
            }
        }
        if (!timThay) {
            console.log("Không tìm thấy sản phẩm.");
        }
        }
        console.log("Trước khi xóa:", danhSachSanPham);
        xoaSanPham(2);
        console.log("Sau khi xóa:", danhSachSanPham);
        productsJSON = JSON.stringify(danhSachSanPham, null, 2);
        console.log("JSON mới:\n", productsJSON);
    }
    else if (i.id === "cau13"){
        const productsJSON = `
        [
            { "id": 1, "name": "iPhone 12", "quantity": 10 },
            { "id": 2, "name": "Samsung Galaxy S21", "quantity": 5 },
            { "id": 3, "name": "Google Pixel 5", "quantity": 8 }
        ]
        `;
        const products = JSON.parse(productsJSON);
        function calculateTotalQuantity() {
        let total = 0; 
        for (let i = 0; i < products.length; i++) {
            total += products[i].quantity;
        }
        return total;
        }
        console.log(calculateTotalQuantity());
        }
  });
});
