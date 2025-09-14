import React from 'react'
import { Link } from "react-router-dom"
export default function Home07() {
  return (
    <div>
        <h1>Đây là trang chủ</h1>
        <p>Đây là trang chủ, thử gõ đường dẫn không tồn tại (ví dụ : abcxyz) vào thanh tìm kiếm để xem thông báo 404</p>
        <Link to="/about07">About</Link>
    </div>
  )
}
