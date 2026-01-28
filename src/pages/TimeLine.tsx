import { motion } from 'framer-motion'
import Timeline from '@mui/lab/Timeline'
import TimelineItem from '@mui/lab/TimelineItem'
import TimelineSeparator from '@mui/lab/TimelineSeparator'
import TimelineConnector from '@mui/lab/TimelineConnector'
import TimelineContent from '@mui/lab/TimelineContent'
import TimelineOppositeContent from '@mui/lab/TimelineOppositeContent'
import TimelineDot from '@mui/lab/TimelineDot'
import { Briefcase, BookOpenText } from 'lucide-react'
export default function CustomizedTimeline() {
  const items = [
    { time: '2023-present', icons: <Briefcase size={20} />, content: { title: 'Frontend Developer', des: 'Building responsive web interfaces with React, TypeScript, and modern CSS. Optimizing performance, state management, and user experience.' } },
    { time: '2022-2023', icons: <Briefcase size={20} />, content: { title: 'Frontend Intern', des: 'Assisted in building and maintaining frontend features using Vue and JavaScript, collaborating with the team to implement UI components and fix bugs.' } }
  ]
  return (
    <>
      <section id="timeline" className="mb-24 scroll-mt-20 mx-6">
        <h1 className="mb-12 text-3xl font-bold text-foreground mt-2">Create History</h1>
        <Timeline position="alternate">
          {items.map((item, index) => (
            <TimelineItem key={index}>
              <TimelineOppositeContent sx={{ m: 'auto 0' }} align="right" variant="body2" color="text.secondary">
                {item.time}
              </TimelineOppositeContent>
              <TimelineSeparator>
                <TimelineConnector />
                <TimelineDot>{item.icons}</TimelineDot>
                <TimelineConnector />
              </TimelineSeparator>
              <TimelineContent sx={{ py: '12px', px: 2 }}>
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.5, duration: 1 }} className="p-4 rounded-md shadow-sm border-border hover:shadow-md transition-shadow">
                  <h2 className="text-center mb-2 text-xl font-semibold text-foreground">{item.content.title}</h2>
                  <div className="text-center text-md text-muted-foreground leading-relaxed">{item.content.des}</div>
                </motion.div>
              </TimelineContent>
            </TimelineItem>
          ))}
        </Timeline>
      </section>
    </>
  )
}
