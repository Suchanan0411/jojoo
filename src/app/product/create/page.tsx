'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import axios from 'axios';
import { useForm, SubmitHandler } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import styles from '../product.module.css';

const productSchema = z.object({
    name: z.string().min(1, 'กรุณากรอกชื่อสินค้า'),
    price: z.coerce.number().min(1, 'ราคาต้องมากกว่า 0'),
    description: z.string()
        .max(100, 'รายละเอียดต้องไม่เกิน 100 ตัวอักษร') 
        .optional(),
});


type ProductFormInputs = z.infer<typeof productSchema>;

export default function CreateProduct() {
    const router = useRouter();
    const [serverError, setServerError] = useState<string | null>(null);

    const {
        register,
        handleSubmit,
        watch, // <--- เรียกใช้ watch เพื่อนับคำ
        formState: { errors, isSubmitting }
    } = useForm<ProductFormInputs>({
        resolver: zodResolver(productSchema) as any,
    });

    const descriptionValue = watch('description') || '';

    const onSubmit: SubmitHandler<ProductFormInputs> = async (data) => {
        try {
            await axios.post('http://localhost:3000/products', data);
            router.push('/product');
        } catch (error: any) {
            setServerError(error.response?.data?.message || 'เชื่อมต่อ Server ไม่สำเร็จ');
        }
    };

    return (
        <div className={styles.container}>
            <h1 className={styles.title}>➕ เพิ่มสินค้าใหม่</h1>

            {serverError && <div className={styles.errorText} style={{ marginBottom: '1rem' }}>{serverError}</div>}

            <form onSubmit={handleSubmit(onSubmit)}>
                <div className={styles.formGroup}>
                    <label className={styles.label}>ชื่อสินค้า</label>
                    <input type="text" {...register('name')} className={styles.input} placeholder="เช่น หูฟังไร้สาย" />
                    {errors.name && <p className={styles.errorText}>* {errors.name.message}</p>}
                </div>

                <div className={styles.formGroup}>
                    <label className={styles.label}>ราคา</label>
                    <input type="number" {...register('price')} className={styles.input} placeholder="0.00" />
                    {errors.price && <p className={styles.errorText}>* {errors.price.message}</p>}
                </div>

                <div className={styles.formGroup}>
                    <label className={styles.label}>รายละเอียด</label>
                    <textarea
                        {...register('description')}
                        className={styles.textarea}
                        rows={4}
                        placeholder="ใส่รายละเอียดสินค้าที่นี่..."
                    />
                    
                    
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '0.5rem' }}>
                        {/* ฝั่งซ้าย: Error Message */}
                        <div style={{ flex: 1 }}>
                            {errors.description && (
                                <p className={styles.errorText} style={{ marginTop: 0 }}>
                                    * {errors.description.message}
                                </p>
                            )}
                        </div>

                        {/* ฝั่งขวา: ตัวนับจำนวน */}
                        <div style={{
                            fontSize: '0.85rem',
                            color: descriptionValue.length > 100 ? '#ef4444' : '#64748b',
                            fontWeight: descriptionValue.length > 100 ? 'bold' : 'normal'
                        }}>
                            {descriptionValue.length} / 100
                        </div>
                    </div>
                </div>

                <div style={{ marginTop: '2rem', display: 'flex' }}>
                    <button type="submit" className={`${styles.btn} ${styles.btnSuccess}`} disabled={isSubmitting}>
                        {isSubmitting ? 'กำลังบันทึก...' : 'บันทึกข้อมูล'}
                    </button>
                    <Link href="/product" className={`${styles.btn} ${styles.btnSecondary}`}>ยกเลิก</Link>
                </div>
            </form>
        </div>
    );
}