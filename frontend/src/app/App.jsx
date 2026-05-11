import "./App.css"
import { Editor } from "@monaco-editor/react"
import { MonacoBinding } from "y-monaco"
import { useRef, useMemo, useState } from "react"
import * as Y from "yjs"
import { SocketIOProvider } from "y-socket.io"
function App() {

  const editorRef = useRef(null)
  const [username, setUsername] = useState(() => {
    return new URLSearchParams(window.location.search).get("username") || ""
  })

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

  const handlejoin = (e) => {
    e.preventDefault()
    const val = e.target.username.value.trim()
    if (val) {
      setUsername(val)
      window.history.pushState({}, "", "?username=" + val)
    }
  }

  if (!username) {
    return (
      <main className="h-screen w-full bg-gray-950 flex flex-col items-center justify-center p-4">
        <div className="w-full max-w-md p-8 rounded-2xl bg-gray-900 border border-gray-800 shadow-2xl">
          <h1 className="text-3xl font-bold text-white mb-6 text-center">Join Workspace</h1>
          <form
            onSubmit={handlejoin}
            className="flex flex-col gap-5">
            <div className="flex flex-col gap-2">
              <label className="text-gray-400 text-sm font-medium ml-1">Username</label>
              <input
                name="username"
                type="text"
                required
                autoFocus
                placeholder="Enter your username"
                className="p-3 rounded-xl bg-gray-800 text-white border border-gray-700 focus:outline-none focus:ring-2 focus:ring-amber-200 transition-all"
              />
            </div>
            <button
              type="submit"
              className="p-3 mt-2 rounded-xl bg-amber-50 text-gray-950 font-bold hover:bg-amber-100 active:scale-[0.98] transition-all cursor-pointer shadow-lg"
            >
              Join Now
            </button>
          </form>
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
