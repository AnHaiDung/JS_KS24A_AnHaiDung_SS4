interface Product{
    id: string;
    name: string;
    price: number;
    category: {
       id: string;
       name: string;
    };
    discount?: number;
};

const listProduct: Product [] =[
    {
        id: "A1",
        name: "Áo sơ mi",
        price: 300000,
        category:{
            id:"B1",
            name:"thời trang nam"
        },
        discount:10,
    },
    {
        id: "A2",
        name: "Áo ba lỗ",
        price: 200000,
        category:{
            id:"B2",
            name:"thời trang nữ"
        },
        discount:20,
    },
    {
        id: "A3",
        name: "máy tính",
        price: 200000,
        category:{
            id:"B3",
            name:"đồ điện tử"
        },
    },
];

function getFinalPrice(product: Product):number {
    if (product.discount) {
        return product.price * (1 - product.discount/100);
    }
    return product.price;
}

function printProductInfo(product: Product):void {
    let priceNew = getFinalPrice(product);
    if (product.discount) {
        console.log(
            `
            Tên: ${product.name}
            Giá gốc: ${product.price} VND
            Giá sau giảm: ${priceNew} VND
            Danh mục: ${product.category.name}
            `
        );
    }else {
         console.log(
            `
            Tên: ${product.name}
            Giá gốc: ${product.price} VND
            Danh mục: ${product.category.name}
            `
        );
    }
}
for(const product of listProduct){
    printProductInfo(product);
}