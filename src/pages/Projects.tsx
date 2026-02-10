import { Card, CardContent } from '@/components/ui/card'
import bg from '../assets/images/bg1.png'
function Projects() {
  const projects = [
    {
      url: 'https://world-oasis-vzuz.vercel.app/',
      alt: 'world-oasis',
      tags: ['React.js', 'StyledComponnet', 'React Query', 'ECharts'],
      imgUrl: bg,
      title: 'World-oasis management system',
      description: 'A management system for the World-oasis project, helping the stuff to manage their work and check in and out.'
    }
  ]
  return (
    <section id="projects" className="mx-6 mb-24 scroll-mt-20">
      <h2 className="mb-12 text-3xl font-bold text-foreground mt-2">Projects</h2>
      <div className="grid gap-8 md:grid-cols-2">
        {projects.map(project => (
          <Card key={project.title} className="py-0 rounded-xl shadow-sm border-border hover:shadow-md transition-shadow overflow-hidden">
            <div className="rounded-t-xl overflow-hidden">
              <a href={project.url} target="_blank" rel="noreferrer" className="block">
                <img src={project.imgUrl} alt={project.title} width="100%" className="transition-transform duration-500 hover:scale-105 hover:brightness-110 object-cover w-full h-auto" />
              </a>
            </div>
            <CardContent className="p-6">
              <h3 className="mb-2 text-lg font-semibold text-foreground">{project.title}</h3>
              <p className="mb-4 text-sm text-muted-foreground leading-relaxed">{project.description}</p>
              <div className="mb-4 flex flex-wrap gap-2">
                {project.tags.map(tag => (
                  <span key={tag} className="hover:scale-105 duration-150 inline-flex items-center rounded-md bg-muted px-2 py-1 text-xs font-medium text-foreground">
                    {tag}
                  </span>
                ))}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  )
}
export default Projects
