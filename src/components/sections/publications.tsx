'use client';

import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { useRef, useState } from 'react';
import Link from 'next/link';
import { BookOpen, Users, FileCheck, ExternalLink } from 'lucide-react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { PUBLICATIONS } from '@/lib/data';

function TiltCard({ children, index }: {
  children: React.ReactNode;
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x);
  const mouseYSpring = useSpring(y);

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["5deg", "-5deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-5deg", "5deg"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;

    const target = e.target as HTMLElement;
    if (target.closest('button') || target.closest('a')) {
      return;
    }

    const rect = ref.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;

    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;

    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;

    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      initial={{
        opacity: 0,
        y: 50,
        scale: 0.95,
        rotateX: 15,
        rotateY: 5,
      }}
      animate={{
        opacity: 1,
        y: 0,
        scale: 1,
        rotateX: 0,
        rotateY: 0,
      }}
      transition={{
        duration: 0.8,
        delay: index * 0.2,
        type: "spring",
        stiffness: 100,
        damping: 15,
      }}
      style={{
        transformStyle: 'preserve-3d',
        rotateX: isHovered ? rotateX : 0,
        rotateY: isHovered ? rotateY : 0,
      }}
      whileHover={{
        y: -8,
        scale: 1.02,
        z: 50,
        transition: { duration: 0.3 },
      }}
      className="h-full"
    >
      {children}
    </motion.div>
  );
}

export default function PublicationsSection() {
  return (
    <section className="w-full py-12 md:py-24 lg:py-32">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          className="flex flex-col items-center justify-center space-y-4 text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-5xl">
            Publications &amp; Patents
          </h2>
          <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            Peer-reviewed research and intellectual property in agentic AI, computer vision, and urban systems.
          </p>
        </motion.div>

        <div className="grid gap-8 md:grid-cols-2 lg:gap-12" style={{ perspective: '1000px' }}>
          {PUBLICATIONS.map((pub, index) => (
            <TiltCard key={pub.id} index={index}>
              <Card
                className="flex h-full transform-gpu flex-col overflow-hidden transition-all duration-300 hover:shadow-2xl relative border-border/50 bg-card/50 backdrop-blur-sm hover:border-primary/20"
                style={{
                  transformStyle: 'preserve-3d',
                  boxShadow: '0 10px 30px rgba(0,0,0,0.1), 0 1px 8px rgba(0,0,0,0.2)',
                }}
              >
                <motion.div
                  className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-secondary/10 opacity-0 rounded-lg"
                  whileHover={{
                    opacity: 1,
                    scale: 1.01,
                    transition: { duration: 0.3 },
                  }}
                  style={{
                    transform: 'translateZ(-10px)',
                    transformStyle: 'preserve-3d',
                  }}
                />
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-primary/5 to-transparent opacity-0 rounded-lg"
                  whileHover={{
                    opacity: 1,
                    transition: { duration: 0.3 },
                  }}
                  style={{
                    transform: 'translateZ(-5px)',
                    transformStyle: 'preserve-3d',
                  }}
                />

                <CardHeader className="space-y-3 relative z-10">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <Badge variant="secondary" className="font-medium">
                      {pub.role}
                    </Badge>
                    <span className="text-xs font-medium text-muted-foreground">
                      {pub.year}
                    </span>
                  </div>
                  <CardTitle className="font-headline text-xl font-bold leading-snug">
                    {pub.title}
                  </CardTitle>
                  <CardDescription className="flex items-start gap-2 text-sm text-primary font-medium">
                    <BookOpen className="h-4 w-4 mt-0.5 shrink-0" />
                    <span>{pub.venue}</span>
                  </CardDescription>
                </CardHeader>

                <CardContent className="flex-grow space-y-4 relative z-10">
                  <div className="space-y-2 text-sm text-muted-foreground">
                    <div className="flex items-start gap-2">
                      <Users className="h-4 w-4 mt-0.5 shrink-0" />
                      <span>{pub.authors}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <FileCheck className="h-4 w-4 shrink-0" />
                      <span>{pub.status}</span>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2 pt-2">
                    {pub.tags.map((tag) => (
                      <Badge key={tag} variant="outline">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </CardContent>

                {pub.url && (
                  <CardFooter className="flex justify-end gap-2 relative z-10">
                    <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                      <Button variant="ghost" size="sm" asChild className="pointer-events-auto">
                        <Link href={pub.url} target="_blank" rel="noopener noreferrer">
                          <ExternalLink className="mr-2 h-4 w-4" /> View Paper
                        </Link>
                      </Button>
                    </motion.div>
                  </CardFooter>
                )}
              </Card>
            </TiltCard>
          ))}
        </div>
      </div>
    </section>
  );
}
