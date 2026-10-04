import { TeamInterface } from '@/types'
import { Users } from 'lucide-react'
import Team from './Team'
const Teams = ({ teams }: { teams: TeamInterface[] }) => {
    return (
        <section className="py-4 md:py-20  border-y border-[hsl(40_30%_25%/0.2)]">
            <div className="w-[90%] mx-auto">
                <div className="text-center max-w-2xl mx-auto mb-12">
                    <Users className="w-10 h-10 text-[hsl(40_70%_60%)] mx-auto mb-3" />
                    <h2 className="text-3xl md:text-4xl font-heading font-bold text-white">فريق العمل</h2>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
                    {teams.map((t: TeamInterface) => (
                        <Team key={t._id} team={t} />
                    ))}
                </div>
            </div>
        </section>
    )
}

export default Teams