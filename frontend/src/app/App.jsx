import "./App.css"
import { Editor } from "@monaco-editor/react"
import { MonacoBinding } from "y-monaco"
import { useRef, useMemo, useState } from "react"
import * as Y from "yjs"
import { SocketIOProvider } from "y-socket.io"
function App() {

  const editorRef = useRef(null)
  const [username, setUsername] = useState("")

  const ydoc = useMemo(() => new Y.Doc(), [])
  const YText = useMemo(() => ydoc.getText("monaco"), [ydoc])

  const handleMount = (editor) => {
    editorRef.current = editor

    const provider = new SocketIOProvider("http://localhost:3000", "monaco", ydoc, {
      autoConnect: true,
    })
    const monacoBinding = new MonacoBinding(
      YText,
      editorRef.current.getModel(),
      new Set([editorRef.current]),
      provider.awareness
    )
  }

  if (!username) {
    return (
      <main className="h-screen w-full bg-gray-950 flex gap-4 p-4 item-center  justify-center">
        <div classname="flex flex-col gap-4">
          <input
            type="text"
            placeholder="Enter your username"
            classname="p-2 rounded-lg bg-gray-800 text-white"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
          <button
            className="p-2 rounded-lg bg-amber-50 text-gray-950 font-bold"
            onClick={() => {
              if (username.trim()) {
                setUsername(username.trim)
              }
            }}
          >
            Join
          </button>
        </div>
      </main>
    )
  }

  return (
    <main
      className="h-screen w-full bg-gray-950 flex gap-4 p-4">
      <aside
        className="h-full w-1/4 bg-amber-50 rounded-lg ">
      </aside>
      <section
        className="w-3/4 bg-neutral-800 rounded-lg overflow-hidden">
        <Editor
          height="100%"
          defaultLanguage="javascript"
          defaultValue="some comment"
          theme="vs-dark"
          onMount={handleMount}
        />



      </section>
    </main>
  )
}

export default App
