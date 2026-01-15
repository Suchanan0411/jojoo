'use client';

import { useEffect, use } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import axios from 'axios';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import styles from '../product.module.css';

const productSchema = z.object({
    name: z.string().min(1, 'กรุณากรอกชื่อสินค้า'),
    price: z.coerce.number().min(1, 'ราคาต้องมากกว่า 0').max(10000, 'ราคาต้องไม่เกิน 10,000'),
    description: z.string().optional(),
});

type ProductFormInputs = z.infer<typeof productSchema>;

export default function EditProduct({ params }: { params: Promise<{ id: string }> }) {
    const { id } = use(params);
    const router = useRouter();

    const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm<ProductFormInputs>({
        resolver: zodResolver(productSchema) as any,
    });

    useEffect(() => {
        axios.get(`http://localhost:3000/products/${id}`)
            .then(res => reset(res.data))
            .catch(() => { alert('ไม่พบข้อมูล'); router.push('/product'); });
    }, [id, reset, router]);

    const onSubmit = async (data: ProductFormInputs) => {
        try {
            await axios.patch(`http://localhost:3000/products/${id}`, data);
            router.push('/product');
        } catch (error) {
            alert('แก้ไขไม่สำเร็จ');
        }
    };

    return (
        <div className={styles.container}>
            <h1 className={styles.title}>✏️ แก้ไขสินค้า (ID: {id})</h1>
            <form onSubmit={handleSubmit(onSubmit)}>
                <div className={styles.formGroup}>
                    <label className={styles.label}>ชื่อสินค้า</label>
                    <input {...register('name')} className={styles.input} />
                    {errors.name && <p className={styles.errorText}>{errors.name.message}</p>}
                </div>
                <div className={styles.formGroup}>
                    <label className={styles.label}>ราคา</label>
                    <input type="number" {...register('price')} className={styles.input} />
                    {errors.price && <p className={styles.errorText}>{errors.price.message}</p>}
                </div>
                <div className={styles.formGroup}>
                    <label className={styles.label}>รายละเอียด</label>
                    <textarea {...register('description')} className={styles.textarea} rows={4} />
                </div>
                <div style={{ marginTop: '2rem' }}>
                    <button type="submit" className={`${styles.btn} ${styles.btnPrimary}`} disabled={isSubmitting}>
                        {isSubmitting ? 'กำลังอัปเดต...' : 'อัปเดตข้อมูล'}
                    </button>
                    <Link href="/product" className={`${styles.btn} ${styles.btnSecondary}`}>ยกเลิก</Link>
                </div>
            </form>
        </div>
    );
}