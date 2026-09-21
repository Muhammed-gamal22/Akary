import React from 'react'
import { Spinner } from "@/components/ui/spinner"
const CustomLoader = () => {
    return (
        <div>
            <Spinner color='#ffec19' className="size-8" />
        </div>
    )
}

export default CustomLoader