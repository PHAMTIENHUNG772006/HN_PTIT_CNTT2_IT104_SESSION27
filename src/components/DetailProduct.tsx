import React from "react";
import { Card } from "antd";
import { Link, useParams } from 'react-router-dom'
export default function DetailProduct() {

   
    const { id } = useParams();

    const products = [
    {
      id: "1",
      name: "Laptop Dell XPS 13",
      price: 32000000,
      description: "Laptop cao cấp với thiết kế mỏng nhẹ, hiệu năng mạnh mẽ.",
    },
    {
      id: "2",
      name: "iPhone 14 Pro Max",
      price: 35000000,
      description: "Điện thoại thông minh với camera chất lượng cao và hiệu năng vượt trội.",
    },
    {
      id: "3",
      name: "Samsung Galaxy S22",
      price: 25000000,
      description: "Smartphone Android với màn hình đẹp và hiệu năng ổn định.",
    },
    {
      id: "4",
      name: "Sony WH-1000XM4",
      price: 7000000,
      description: "Tai nghe chống ồn chủ động, âm thanh chất lượng cao.",
    },
    {
      id: "5",
      name: "Apple Watch Series 8",
      price: 12000000,
      description: "Đồng hồ thông minh với nhiều tính năng theo dõi sức khỏe.",
    },
  ];

  const product = products.find((item) => item.id === id);

  if (!product) {
    return <p>Sản phẩm không tồn tại.</p>;
  }

  return (
   <div style={{ padding: "20px" }}>
      <Card title={product.name} bordered={true}>
        <p>Giá: {product.price.toLocaleString()} VND</p>
        <p>{product.description}</p>
        <Link to="/productList">Quay lại danh sách sản phẩm</Link>
      </Card>
    </div>

  );
}
