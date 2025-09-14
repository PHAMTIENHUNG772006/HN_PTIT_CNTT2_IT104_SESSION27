import React, { useState } from "react";
import { Card, Col, Row } from "antd";
import { Link } from 'react-router-dom'

export default function ProductList() {
  const [listProduct] = useState([
    {
      id: 1,
      name: "Laptop Dell XPS 13",
      price: 32000000,
      description: "Laptop cao cấp với thiết kế mỏng nhẹ, hiệu năng mạnh mẽ.",
    },
    {
      id: 2,
      name: "iPhone 14 Pro Max",
      price: 35000000,
      description:
        "Điện thoại thông minh với camera chất lượng cao và hiệu năng vượt trội.",
    },
    {
      id: 3,
      name: "Samsung Galaxy S22",
      price: 25000000,
      description: "Smartphone Android với màn hình đẹp và hiệu năng ổn định.",
    },
    {
      id: 4,
      name: "Sony WH-1000XM4",
      price: 7000000,
      description: "Tai nghe chống ồn chủ động, âm thanh chất lượng cao.",
    },
    {
      id: 5,
      name: "Apple Watch Series 8",
      price: 12000000,
      description: "Đồng hồ thông minh với nhiều tính năng theo dõi sức khỏe.",
    },
  ]);



  return (
    <div>
      <div
        style={{
          backgroundColor: "#007BFF",
          color: "#fff",
          textAlign: "center",
          padding: "20px",
        }}
      >
        <h1>Trang chi tiết sản phẩm</h1>
        <p>Danh sách sản phẩm</p>
      </div>

      <div style={{ padding: "20px" }}>
        <Row gutter={[16, 16]}>
          {listProduct.map((element) => (
            <Col key={element.id} span={8}>
              <Card title={element.name} bordered={true}>
                <p>Giá: {element.price.toLocaleString()} VND</p>
                <Link to={`/detailProduct/${element.id}`} >Chi tiết sản phẩm</Link>
              </Card>
            </Col>
          ))}
        </Row>
      </div>
    </div>
  );
}