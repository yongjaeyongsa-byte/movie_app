import React from 'react'

class App extends React.Component() {
    state = {
        count: 0,
    }
    add = () => {
        console.log('add')
    }
    minus = () => {
        console.log('minus')
    }
    render() {
        return (
            <div>
                <h1>I'm a class Component</h1>
                <button onClick={this.add}>Add</button>
                <button onClick={this.minus}>Minus</button>
            </div>
        )
    }
}

export default App
