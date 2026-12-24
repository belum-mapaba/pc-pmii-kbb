import { redirect } from 'next/navigation'
export default async function Page({ params }) { redirect('/baca/' + (await params).slug) }
