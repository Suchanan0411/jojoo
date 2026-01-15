'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import axios from 'axios';
import { Product } from '@/types/product'; 
import styles from './product.module.css'; 

export default function ProductList() {
    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(true);

    const fetchProducts = async () => {
        try {
            const res = await axios.get('http://localhost:3000/products');
            setProducts(res.data);
        } catch (error) {
            console.error('Error fetching products:', error);
            alert('เชื่อมต่อ Backend ไม่ได้ กรุณาเช็คว่ารัน Server หรือยัง'); 
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => { fetchProducts(); }, []);

    const handleDelete = async (id: string) => {
  if (!confirm('ยืนยันการลบสินค้า?')) return;
  try {
    await axios.delete(`http://localhost:3000/products/${id}`);
    fetchProducts();
  } catch (error) {
    alert('ลบไม่สำเร็จ');
  }
};


    return (
        <div className={styles.container}>
            <div className={styles.title}>
                <span>📦 สต็อกสินค้า</span>
                <Link href="/product/create" className={`${styles.btn} ${styles.btnSuccess}`}>
                    + เพิ่มสินค้า
                </Link>
            </div>

            {loading ? (
                <p style={{ textAlign: 'center', color: '#64748b' }}>กำลังโหลดข้อมูล...</p>
            ) : (
                <table className={styles.table}>
                    <thead>
                        <tr>
                            <th className={styles.th}>ID</th>
                            <th className={styles.th}>ชื่อสินค้า</th>
                            <th className={styles.th}>ราคา</th>
                            <th className={styles.th}>จัดการ</th>
                        </tr>
                    </thead>
                    <tbody>
                        {products.length === 0 ? (
                            <tr>
                                <td colSpan={4} style={{textAlign: 'center', padding: '2rem'}}>
                                    ยังไม่มีสินค้า <Link href="/product/create" style={{color: 'blue'}}>เพิ่มเลย!</Link>
                                </td>
                            </tr>
                        ) : (
                            products.map((p) => (
                                <tr key={p._id} className={styles.tr}>
                                    <td className={styles.td}>#{p._id}</td>
                                    <td className={styles.td} style={{ fontWeight: 500 }}>{p.name}</td>
                                    <td className={styles.td} style={{ fontFamily: 'monospace' }}>฿{p.price.toLocaleString()}</td>
                                    <td className={styles.td}>
                                        
                                
                                        <Link href={`/product/${p._id}`} className={`${styles.btn} ${styles.btnSecondary}`} style={{ marginRight: '5px' }}>
                                            แก้ไข
                                        </Link>
                                        <button onClick={() => handleDelete(String(p._id))} className={`${styles.btn} ${styles.btnDanger}`}>
                                            ลบ
                                        </button>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            )}
        </div>
    );
}