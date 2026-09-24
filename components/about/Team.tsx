import React from 'react'
import { TeamInterface } from '@/types'

const Team = ({ team }: { team: TeamInterface }) => {
    return (
        <div key={team._id} className="text-center">
            <div className="w-24 h-24 rounded-full gold-gradient mx-auto mb-4 flex items-center justify-center text-3xl font-heading font-bold text-[hsl(220_30%_10%)]">
                {team.user_name?.split(" ")[0][0]}
            </div>
            <p className="font-heading font-bold text-white">{team.user_name}</p>
            <p className="text-xs gold-text mt-1">{team.user_role}</p>
        </div>
    )
}

export default Team