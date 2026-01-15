'use client';

import Link from 'next/link';
import { useRouter, usePathname } from 'next/navigation';
import { useState, useEffect } from 'react';

export default function Navbar() {
    const router = useRouter();
    const pathname = usePathname(); 
    const [mounted, setMounted] = useState(false);

    useEffect(() => setMounted(true), []);

    if (!mounted) return null; 

    return (
        <nav style={{
            backgroundColor: '#ffffff',
            borderBottom: '1px solid #e2e8f0',
            padding: '0.75rem 0',
            position: 'sticky',
            top: 0,
            zIndex: 50,
            boxShadow: '0 1px 2px 0 rgba(0, 0, 0, 0.05)'
        }}>
            <div style={{ maxWidth: '1000px', margin: '0 auto', padding: '0 2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>

                <Link href="/product" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <span style={{ fontSize: '1.5rem' }}>🚀</span>
                    <span style={{ fontWeight: '800', fontSize: '1.25rem', color: '#0f172a' }}>StockPro</span>
                </Link>

                {/* Navigation Controls */}
                <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                    {/* ปุ่มย้อนกลับ */}
                    <button
                        onClick={() => router.back()}
                        style={navBtnStyle}
                        title="ย้อนกลับ"
                    >
                        ← Back
                    </button>

                    {/* ปุ่มไปข้างหน้า (จะทำงานก็ต่อเมื่อเคยกด back มาก่อน) */}
                    <button
                        onClick={() => router.forward()}
                        style={navBtnStyle}
                        title="ถัดไป"
                    >
                        Next →
                    </button>

                    <div style={{ width: '1px', height: '24px', background: '#cbd5e1', margin: '0 0.5rem' }}></div>

                    <div style={{ fontSize: '0.875rem', color: '#64748b', fontWeight: 500 }}>
                        {pathname === '/product' ? '📦 รายการสินค้า' :
                            pathname.includes('create') ? '➕ เพิ่มสินค้า' :
                                pathname.includes('detail') ? ' รายละเอียด' : ' แก้ไขข้อมูล'}
                    </div>
                </div>
            </div>
        </nav>
    );
}

const navBtnStyle = {
    background: 'transparent',
    border: '1px solid #e2e8f0',
    padding: '0.4rem 0.8rem',
    borderRadius: '6px',
    cursor: 'pointer',
    fontSize: '0.85rem',
    fontWeight: '600',
    color: '#475569',
    transition: 'all 0.2s',
    display: 'flex',
    alignItems: 'center',
    gap: '4px'
};