'use client'
import Image from 'next/image'
import { FC, useState } from 'react'
import SectionLabel from '@/components/wow/shared/SectionLabel'
import { ITeamMember } from './TeamGallery'
import Link from '@/components/shared/SiteLink'

interface TeamsProps {
  team: ITeamMember[]
}

const Teams: FC<TeamsProps> = ({ team }) => {
  const [activeIndex, setActiveIndex] = useState(0)

  return (
    <div className="flex h-96 items-center justify-center space-x-4 overflow-hidden">
      {team.map((member, index) => (
        <div
          key={member.id}
          className={`group relative h-96 cursor-pointer transition-all duration-500 ease-in-out ${
            index === activeIndex ? 'w-96' : 'w-40'
          }`}
          onMouseEnter={() => setActiveIndex(index)}>
          <Image
            width={344}
            height={388}
            src={member.image}
            alt={`Team member ${member.title}`}
            className="h-full w-full object-cover rounded-radius-sm transition-all duration-300 ease-in-out"
          />
          <div
            className={`underline-hover-effect rounded-radius-sm absolute bottom-0 left-0 right-0 m-5 bg-primary px-5 py-7 transition-all duration-500 ${index === activeIndex ? 'translate-y-0 opacity-100' : '-translate-y-40 opacity-0'}`}>
            <Link href={`/team/${member.id}`}>
              <div className="project-title mb-1">
                <h3 className="text-4xl leading-tight tracking-tight text-white">{member.title}</h3>
              </div>
            </Link>
            <SectionLabel className="mt-2 bg-white/30 dark:bg-secondary/10 text-white">{member.position}</SectionLabel>
          </div>
        </div>
      ))}
    </div>
  )
}

export default Teams
