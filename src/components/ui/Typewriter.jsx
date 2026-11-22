import { useEffect, useState } from 'react'

export default function Typewriter({ words, className = '' }) {
  const [i, setI] = useState(0)
  const [txt, setTxt] = useState(words[0])
  const [del, setDel] = useState(false)
  const reduce = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

  useEffect(() => {
    if (reduce) return undefined
    const word = words[i % words.length]
    let t
    if (!del && txt === word) t = setTimeout(() => setDel(true), 1700)
    else if (del && txt === '') {
      t = setTimeout(() => {
        setDel(false)
        setI((n) => (n + 1) % words.length)
      }, 250)
    } else {
      t = setTimeout(
        () => setTxt(del ? word.slice(0, txt.length - 1) : word.slice(0, txt.length + 1)),
        del ? 28 : 55
      )
    }
    return () => clearTimeout(t)
  }, [txt, del, i, words, reduce])

  return (
    <span className={className}>
      {txt}
      <span className="cursor-blink text-fuchsia-500">▍</span>
    </span>
  )
}
