import React from "react";
import { Card, Col, Row } from "antd";
import { Link } from 'react-router-dom'

export interface IDataTask {
  id: number;
  title: string;
  description: string;
}

// eslint-disable-next-line react-refresh/only-export-components
export const tasks: IDataTask[] = [
  {
    id: 1,
    title: "Học React Router",
    description: "Làm quen với Dynamic Routes và useNavigate",
  },
  {
    id: 2,
    title: "On lại Tailwind",
    description: "Thực hành tạo UI cơ bản bằng Tailwind CSS",
  },
  {
    id: 3,
    title: "Hoàn thành BTVN",
    description: "Đẩy code lên GitHub và nộp link",
  },
];


export default function TaskList() {
  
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
<h1>Trang chi tiết công việc</h1>
<p>Danh sách công việc</p>
      </div>

      <div style={{ padding: "20px" }}>
        <Row gutter={[16, 16]}>
          {tasks.map((element) => (
            <Col key={element.id} span={8}>
              <Card title={element.title} bordered={true}>
                <Link to={`/detailTask/${element.id}`}>Chi tiết công việc</Link>
              </Card>
            </Col>
          ))}
        </Row>
      </div>
    </div>
  );
}