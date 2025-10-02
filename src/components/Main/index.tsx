'use client'

type MainProps = {
  title?: string
  description?: string
}

const Main = ({
  title = 'NextJS Template',
  description = 'Typscript, ReactJS, NextJS, Tailwind, Storybook and Jest'
}: MainProps) => {
  return (
    <main className="bg-test flex h-full w-full flex-col items-center justify-center p-8 text-center text-white">
      <h1 className="text-2xl">{title}</h1>
      <h2 className="text-x1 font-normal">{description}</h2>
    </main>
  )
}

export default Main
