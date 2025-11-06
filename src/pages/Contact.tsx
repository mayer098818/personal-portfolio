import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Mail, Linkedin, Github } from 'lucide-react'

const socialLinks = [
  {
    icon: Mail,
    label: 'Email',
    href: 'mailto:alex@example.com',
    username: 'alex@example.com'
  },
  {
    icon: Linkedin,
    label: 'LinkedIn',
    href: 'https://linkedin.com',
    username: 'alexmorgan'
  },
  {
    icon: Github,
    label: 'GitHub',
    href: 'https://github.com',
    username: 'alexmorgan'
  }
]

function Contact() {
  return (
    <section id="contact" className="mb-24 scroll-mt-4 mx-6">
      <h2 className="mb-12 text-3xl font-bold text-foreground mt-2">Contact Me</h2>
      <Card className="max-w-[80%] mx-auto rounded-xl shadow-sm border-border">
        <CardContent className="p-8">
          <p className="mb-8 text-lg text-muted-foreground text-pretty">I'm always interested in hearing about new projects and opportunities. Feel free to reach out!</p>
          <div className="grid gap-8 sm:grid-cols-2">
            {socialLinks.map(link => (
              <Button key={link.label} variant="outline" className="justify-start h-auto py-4 px-6 bg-transparent" asChild>
                <a href={link.href} target="_blank" rel="noopener noreferrer">
                  <link.icon className="mr-3 h-5 w-5 shrink-0" />
                  <div className="text-left">
                    <div className="text-sm font-medium text-foreground">{link.label}</div>
                    <div className="text-xs text-muted-foreground">{link.username}</div>
                  </div>
                </a>
              </Button>
            ))}
          </div>
        </CardContent>
      </Card>
    </section>
  )
}
export default Contact
