export default function Footer() {
    return (
        <footer
            className={`
                bg-[#F7F9FB]/80 backdrop-blur-2xl border-b border-gray-200
                drop-shadow-[0_-4px_4px_rgba(0,0,0,0.15)]
                py-5 font-jakarta text-center text-xs
                w-full fixed bottom-0
            `}
        >
            © 2026 Acme Corp. All rights reserved.
        </footer>
    )
}