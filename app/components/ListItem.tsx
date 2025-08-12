import Link from "next/link"
import getFormattedDate from "@/lib/getFormattedDate"

type Props = {
    post: Meta
}

export default function ListItem({ post }: Props) {
    const { id, title, date } = post
    const formattedDate = getFormattedDate(date)
    return (
        <li className="mt-4 text-2xl dark:text-white/90">
            <Link href={`/posts/${id}`} className=" underline dark:hover:text-white hover:text-black/70">
                {title}
            </Link>
            <p className="mt-1 text-sm">{formattedDate}</p>
        </li>
    )
}