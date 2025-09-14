import React from "react";
import { Card } from "antd";
import { Link, useParams } from 'react-router-dom'
import { tasks } from './TaskList';
export default function DeatailTask() {

   
 const { id } = useParams();


  const task = tasks.find((item) => Number(item.id) === Number(id));

  if (!task) {
    return <p>Sản phẩm không tồn tại.</p>;
  }

  return (
   <div style={{ padding: "20px" }}>
      <Card title={task.title} bordered={true}>
        <p>{task.description}</p>
        <Link to="/taskList">Quay lại </Link>
      </Card>
    </div>

  );
}
