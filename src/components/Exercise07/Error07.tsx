import React from "react";
import "./error.css";
import { Link } from "react-router-dom";
export default function Error07() {
  return (
    <div>
      <div className="container">
        <div className="emoji">😟</div>
        <h2>Trang bạn tìm không tồn tại.</h2>
        <p>Có thể đường dẫn bạn nhập sai hoặc trang đã được di chuyển.</p>
        <div className="actions">
          <Link to={"/home07"}>Quay lại trang chủ</Link>
          <Link to={"/about07"}>Quay lại</Link>
        </div>
        <p className="note">
          Nếu vẫn đề tiếp tục, kiểm tra URL hoặc liên hệ quản trị viên.
        </p>
      </div>
    </div>
  );
}
