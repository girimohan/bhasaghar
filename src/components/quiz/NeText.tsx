// Shows Devanagari inside mixed text in the Nepali font, tagged lang="ne".

const RUN = /([ऀ-ॿ](?:[ऀ-ॿ‌‍ ।?!,]*[ऀ-ॿ।?!])?)/g

export function NeText({ text }: { text: string }) {
  const parts = text.split(RUN)
  return (
    <>
      {parts.map((part, index) => index % 2 === 1
        ? <span key={index} lang="ne" className="font-nepali">{part}</span>
        : part)}
    </>
  )
}
