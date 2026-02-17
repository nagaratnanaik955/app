import React from 'react'

class ErrorBoundary extends React.Component {
    constructor(props) {
        super(props)
        this.state = { hasError: false, error: null, errorInfo: null }
    }

    static getDerivedStateFromError(error) {
        return { hasError: true, error }
    }

    componentDidCatch(error, errorInfo) {
        console.error("ErrorBoundary caught an error", error, errorInfo)
        this.setState({ errorInfo })
    }

    render() {
        if (this.state.hasError) {
            return (
                <div className="p-8 bg-red-50 text-red-900 border border-red-200 rounded min-h-screen">
                    <h1 className="text-2xl font-bold mb-4">Something went wrong.</h1>
                    <div className="mb-4">
                        <h2 className="font-semibold">Error:</h2>
                        <pre className="p-4 bg-white border border-red-100 rounded overflow-auto">
                            {this.state.error && this.state.error.toString()}
                        </pre>
                    </div>
                    <div>
                        <h2 className="font-semibold">Component Stack:</h2>
                        <pre className="p-4 bg-white border border-red-100 rounded overflow-auto text-xs">
                            {this.state.errorInfo && this.state.errorInfo.componentStack}
                        </pre>
                    </div>
                </div>
            )
        }

        return this.props.children
    }
}

export default ErrorBoundary
