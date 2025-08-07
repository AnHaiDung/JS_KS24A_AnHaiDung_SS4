"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
;
const listProduct = [
    {
        id: "A1",
        name: "Áo sơ mi",
        price: 300000,
        category: {
            id: "B1",
            name: "thời trang nam"
        },
        discount: 10,
    },
    {
        id: "A2",
        name: "Áo ba lỗ",
        price: 200000,
        category: {
            id: "B2",
            name: "thời trang nữ"
        },
        discount: 20,
    },
    {
        id: "A3",
        name: "máy tính",
        price: 200000,
        category: {
            id: "B3",
            name: "đồ điện tử"
        },
    },
];
function getFinalPrice(product) {
    if (product.discount) {
        return product.price * (1 - product.discount / 100);
    }
    return product.price;
}
function printProductInfo(product) {
    let priceNew = getFinalPrice(product);
    if (product.discount) {
        console.log(`
            Tên: ${product.name}
            Giá gốc: ${product.price} VND
            Giá sau giảm: ${priceNew} VND
            Danh mục: ${product.category.name}
            `);
    }
    else {
        console.log(`
            Tên: ${product.name}
            Giá gốc: ${product.price} VND
            Danh mục: ${product.category.name}
            `);
    }
}
for (const product of listProduct) {
    printProductInfo(product);
}
//# sourceMappingURL=bai6.js.map