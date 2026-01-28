import { Card, CardContent } from '@/components/ui/card'
import { Atom, Users, Book, Settings, Link, MonitorSmartphone } from 'lucide-react'
const Expertise = () => {
  const expertise = [
    {
      icon: Atom,
      title: 'Frameworks and Libraries',
      description: 'Building scalable, component-driven web applications using React, Vue, Redux, MUI, Ant Design, React Hook Form.'
    },

    {
      icon: Book,
      title: 'Languages',
      description: 'Writing clean, maintainable code with TypeScript, JavaScript (ES6+), HTML5, and Tailwind.'
    },
    {
      icon: Settings,
      title: 'Tooling',
      description: 'Experienced with modern build tools like Webpack, NPM, Git for streamlined development.'
    },
    {
      icon: Link,
      title: 'API & Data',
      description: 'Integrating and managing data efficiently through RESTful APIs and React Query.'
    },
    {
      icon: MonitorSmartphone,
      title: 'Testing',
      description: 'Implementing robust testing strategies using Jest and React Testing Library to ensure code quality.'
    },
    {
      icon: Users,
      title: 'Collaboration',
      description: 'Working effectively in cross-functional teams, leading code reviews, and mentoring junior developers.'
    }
  ]
  return (
    <section id="expertise" className="mb-24 scroll-mt-20 mx-6">
      <h2 className="mb-12 text-3xl font-bold text-foreground mt-2">Expertise</h2>
      <div className="grid gap-6 sm:grid-cols-2">
        {expertise.map(item => (
          <Card key={item.title} className="p-6 rounded-xl shadow-sm border-border hover:shadow-md transition-shadow">
            <CardContent className="p-4">
              <item.icon className="mb-4 h-10 w-10 text-foreground" />
              <h3 className="mb-2 text-xl font-semibold text-foreground">{item.title}</h3>
              <p className="text-md text-muted-foreground leading-relaxed">{item.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  )
}

export default Expertise
