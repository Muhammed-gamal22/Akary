import CustomLoader from '@/customs/CustomLoader'
import React from 'react'

const loading = () => {
    return (
        <div className="fixed inset-0 z-[99999] flex h-screen w-screen items-center justify-center bg-black/30 backdrop-blur-sm">
            <CustomLoader />
        </div>
    )
}

export default loading