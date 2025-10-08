export default function Card({children}: {children: React.ReactNode}) {
    return(
        <div className=" p-6 rounded-lg shadow-md w-full max-w-md mx-auto">
            {children}
        </div>
    )
}