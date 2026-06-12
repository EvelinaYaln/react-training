import type { FC } from 'react'

type Props = {
  skillsList: string[]
}
export const SkillSetList: FC<Props> = ({ skillsList }) => {
  return (
    <div style={{ margin: '25px' }}>
      <h3>List of skills</h3>
      <ul>
        {skillsList.map((skill, i) => (
          <li key={i}>{skill}</li>
        ))}
      </ul>
    </div>
  )
}
