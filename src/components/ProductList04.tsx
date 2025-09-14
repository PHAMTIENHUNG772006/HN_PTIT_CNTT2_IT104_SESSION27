import React, { useEffect, useState } from 'react'
import { useSearchParams } from "react-router-dom";

interface IProduct {
  id: number;
  name: string;
  price: number;
  description: string;
}


// eslint-disable-next-line react-refresh/only-export-components
export const products: IProduct[] = [
  {
    id: 1,
    name: "iPhone 15 Pro",
    price: 28000000,
    description: "Chiếc điện thoại đỉnh cao với chip A17 Pro và camera tiên tiến.",
  },
  {
    id: 2,
    name: "Samsung Galaxy S23 Ultra",
    price: 25000000,
    description: "Smartphone flagship của Samsung với camera 200MP.",
  },
  {
    id: 3,
    name: "MacBook Air M2",
    price: 30000000,
    description: "Laptop mỏng nhẹ với chip Apple M2 hiệu năng cao.",
  },
  {
    id: 4,
    name: "Dell XPS 13",
    price: 27000000,
    description: "Laptop nhỏ gọn với màn hình InfinityEdge sắc nét.",
  },
  {
    id: 5,
    name: "iPad Pro 12.9\"",
    price: 32000000,
    description: "Máy tính bảng cao cấp với chip M2 và màn hình Liquid Retina XDR.",
  },
];


export default function ProductList04() {
    const [input,setInput] = useState("");
    const [searchParams,setSearchParams] = useSearchParams("");
    
    useEffect(() => {
        const search = searchParams.get("search") || "" ;
        setInput(search)
    },[searchParams])

    const handleChange = (e : React.ChangeEvent<HTMLInputElement>) => {

    setInput(e.target.value);
    
}

const handleClick = () => {
    if (input) {
        setSearchParams({search: input})
    }else{
        setSearchParams()
    }
}



  return (
    <div>
        <input value={input} onChange={handleChange} type="text" placeholder="Nhập từ khoá tìm kiếm" />
        <button onClick={handleClick}>Clink</button>
    </div>
  )
}
