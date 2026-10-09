import React from 'react'

const AuthFooter = () => {
    return (
        <footer className="border-t border-[hsl(40_30%_25%/0.2)] mt-8">
            <div className="w-[90%] mx-auto py-8 grid gap-6 md:grid-cols-3 text-sm text-[hsl(40_15%_70%)]">
                <div>
                    <p className="font-heading font-bold text-[hsl(40_30%_95%)] mb-2">عقارات مصر</p>
                    <p>العنوان: مصر - القاهرة - التجمع الخامس</p>
                </div>
                <div className="space-y-1">
                    <p>الهاتف: <span dir="ltr">01001001001</span></p>
                    <p>البريد: <span dir="ltr">[EMAIL_ADDRESS]</span></p>
                </div>
                <div className="md:text-left">
                    <p className="tracking-[0.25em] uppercase gold-text font-semibold text-xs">Luxury Real Estate</p>
                    <p className="mt-2 text-xs">© {new Date().getFullYear()} مدعوم بمنصة عقارى</p>
                </div>
            </div>
        </footer>
    )
}

export default AuthFooter