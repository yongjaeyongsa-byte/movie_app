import React from 'react'
class App extends React.Component() {
    state = {
        count: 0,
    }
    render() {
        return (
            <div>
                <h1>I'm a class Component</h1>
                <button>Add</button>
                <button>Minus</button>
            </div>
        )
    }
}

export default App
