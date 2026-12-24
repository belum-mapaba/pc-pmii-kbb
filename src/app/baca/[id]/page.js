'use client'
import { useParams } from 'next/navigation'
import D from '@/components/DaftarPublik'
export default function Page() { return <D id={useParams().id} jenis="" /> }
