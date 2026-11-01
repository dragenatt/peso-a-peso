const TOKEN = /(\*\*[^*]+\*\*|==[^=]+==)/g

/**
 * Texto de contenido con el formato mínimo de las lecciones:
 * **negritas** para cantidades y ==marcatextos== para el término clave.
 */
export function RichText({ text }: { text: string }) {
  return (
    <>
      {text.split(TOKEN).map((part, index) => {
        if (part.length > 4 && part.startsWith('**') && part.endsWith('**')) {
          return <strong key={index}>{part.slice(2, -2)}</strong>
        }
        if (part.length > 4 && part.startsWith('==') && part.endsWith('==')) {
          return <mark key={index}>{part.slice(2, -2)}</mark>
        }
        return part
      })}
    </>
  )
}
