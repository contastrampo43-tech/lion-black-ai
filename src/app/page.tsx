"use client"

import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Progress } from '@/components/ui/progress'
import { 
  Play, 
  Pause, 
  RotateCcw, 
  CheckCircle, 
  XCircle, 
  Clock,
  Zap,
  Target,
  BarChart3,
  FileText,
  Settings,
  Plus,
  Trash2,
  Edit,
  Save,
  AlertTriangle,
  Timer,
  Activity,
  TrendingUp,
  Users,
  Database,
  Download,
  Upload,
  RefreshCw,
  Filter,
  Search,
  Calendar,
  ChevronDown,
  ChevronUp
} from 'lucide-react'

interface Test {
  id: string
  name: string
  description: string
  status: 'idle' | 'running' | 'passed' | 'failed'
  duration?: number
  result?: string
  createdAt: Date
  lastRun?: Date
  category?: string
  priority?: 'low' | 'medium' | 'high' | 'critical'
}

interface TestSuite {
  id: string
  name: string
  tests: Test[]
  status: 'idle' | 'running' | 'completed'
  description?: string
  createdAt: Date
}

export default function TestApp() {
  const [testSuites, setTestSuites] = useState<TestSuite[]>([])
  const [newTestName, setNewTestName] = useState('')
  const [newTestDescription, setNewTestDescription] = useState('')
  const [selectedSuite, setSelectedSuite] = useState('1')
  const [isRunningAll, setIsRunningAll] = useState(false)
  const [mounted, setMounted] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const [filterStatus, setFilterStatus] = useState<'all' | 'passed' | 'failed' | 'idle'>('all')
  const [expandedSuites, setExpandedSuites] = useState<Set<string>>(new Set())
  const [newTestCategory, setNewTestCategory] = useState('')
  const [newTestPriority, setNewTestPriority] = useState<Test['priority']>('medium')

  // Inicializar dados após montagem do componente
  useEffect(() => {
    setMounted(true)
    
    // Dados iniciais mais robustos
    const initialTestSuites: TestSuite[] = [
      {
        id: '1',
        name: 'Testes de API REST',
        description: 'Testes de endpoints da API principal',
        status: 'idle',
        createdAt: new Date(),
        tests: [
          {
            id: '1-1',
            name: 'GET /api/users',
            description: 'Verificar se retorna lista de usuários com paginação',
            status: 'idle',
            createdAt: new Date(),
            category: 'API',
            priority: 'high'
          },
          {
            id: '1-2',
            name: 'POST /api/users',
            description: 'Criar novo usuário com validação de dados',
            status: 'idle',
            createdAt: new Date(),
            category: 'API',
            priority: 'critical'
          },
          {
            id: '1-3',
            name: 'PUT /api/users/:id',
            description: 'Atualizar usuário existente com autorização',
            status: 'idle',
            createdAt: new Date(),
            category: 'API',
            priority: 'medium'
          },
          {
            id: '1-4',
            name: 'DELETE /api/users/:id',
            description: 'Remover usuário com verificação de dependências',
            status: 'idle',
            createdAt: new Date(),
            category: 'API',
            priority: 'high'
          }
        ]
      },
      {
        id: '2',
        name: 'Testes de Interface (E2E)',
        description: 'Testes end-to-end da interface do usuário',
        status: 'idle',
        createdAt: new Date(),
        tests: [
          {
            id: '2-1',
            name: 'Fluxo de Login Completo',
            description: 'Testar login, autenticação e redirecionamento',
            status: 'idle',
            createdAt: new Date(),
            category: 'UI/UX',
            priority: 'critical'
          },
          {
            id: '2-2',
            name: 'Navegação Responsiva',
            description: 'Testar menu em diferentes resoluções',
            status: 'idle',
            createdAt: new Date(),
            category: 'UI/UX',
            priority: 'medium'
          },
          {
            id: '2-3',
            name: 'Formulários de Cadastro',
            description: 'Validar todos os campos e mensagens de erro',
            status: 'idle',
            createdAt: new Date(),
            category: 'Forms',
            priority: 'high'
          }
        ]
      },
      {
        id: '3',
        name: 'Testes de Performance',
        description: 'Monitoramento de performance e otimização',
        status: 'idle',
        createdAt: new Date(),
        tests: [
          {
            id: '3-1',
            name: 'Tempo de Carregamento',
            description: 'Verificar se página carrega em menos de 3s',
            status: 'idle',
            createdAt: new Date(),
            category: 'Performance',
            priority: 'high'
          },
          {
            id: '3-2',
            name: 'Uso de Memória',
            description: 'Monitorar consumo de RAM durante uso',
            status: 'idle',
            createdAt: new Date(),
            category: 'Performance',
            priority: 'medium'
          },
          {
            id: '3-3',
            name: 'Teste de Carga',
            description: 'Simular 1000 usuários simultâneos',
            status: 'idle',
            createdAt: new Date(),
            category: 'Load Testing',
            priority: 'critical'
          }
        ]
      },
      {
        id: '4',
        name: 'Testes de Segurança',
        description: 'Verificações de vulnerabilidades e segurança',
        status: 'idle',
        createdAt: new Date(),
        tests: [
          {
            id: '4-1',
            name: 'Injeção SQL',
            description: 'Testar proteção contra SQL injection',
            status: 'idle',
            createdAt: new Date(),
            category: 'Security',
            priority: 'critical'
          },
          {
            id: '4-2',
            name: 'Autenticação JWT',
            description: 'Validar tokens e expiração',
            status: 'idle',
            createdAt: new Date(),
            category: 'Security',
            priority: 'high'
          }
        ]
      }
    ]
    
    setTestSuites(initialTestSuites)
    setExpandedSuites(new Set(['1', '2'])) // Expandir as duas primeiras por padrão
  }, [])

  // Loading state para evitar hydration mismatch
  if (!mounted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 dark:from-gray-900 dark:to-gray-800 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600 dark:text-gray-400">Carregando TestApp Pro...</p>
        </div>
      </div>
    )
  }

  const runSingleTest = async (suiteId: string, testId: string) => {
    // Marcar teste como executando
    setTestSuites(prev => prev.map(suite => 
      suite.id === suiteId 
        ? {
            ...suite,
            tests: suite.tests.map(test => 
              test.id === testId 
                ? { ...test, status: 'running' as const, lastRun: new Date() }
                : test
            )
          }
        : suite
    ))

    // Simular execução do teste com tempo realista baseado na prioridade
    const test = testSuites.find(s => s.id === suiteId)?.tests.find(t => t.id === testId)
    const baseTime = test?.priority === 'critical' ? 3000 : test?.priority === 'high' ? 2000 : 1500
    const executionTime = Math.random() * baseTime + 500
    await new Promise(resolve => setTimeout(resolve, executionTime))

    // Taxa de sucesso baseada na prioridade (testes críticos são mais rigorosos)
    const successRate = test?.priority === 'critical' ? 0.7 : test?.priority === 'high' ? 0.8 : 0.9
    const success = Math.random() < successRate
    const duration = Math.floor(executionTime)

    // Resultados mais detalhados
    const successMessages = [
      'Teste executado com sucesso - Todos os critérios foram atendidos',
      'Execução bem-sucedida - Performance dentro dos parâmetros esperados',
      'Teste passou - Funcionalidade validada corretamente',
      'Sucesso - Todos os assertions foram validados'
    ]

    const failureMessages = [
      'Falha na execução - Timeout após 30 segundos',
      'Erro de validação - Dados retornados não conferem',
      'Falha de conexão - Serviço indisponível',
      'Assertion falhou - Resultado não esperado',
      'Erro de autenticação - Token inválido',
      'Performance abaixo do esperado - Tempo limite excedido'
    ]

    const result = success 
      ? successMessages[Math.floor(Math.random() * successMessages.length)]
      : failureMessages[Math.floor(Math.random() * failureMessages.length)]

    // Atualizar resultado do teste
    setTestSuites(prev => prev.map(suite => 
      suite.id === suiteId 
        ? {
            ...suite,
            tests: suite.tests.map(test => 
              test.id === testId 
                ? { 
                    ...test, 
                    status: success ? 'passed' as const : 'failed' as const,
                    duration,
                    result,
                    lastRun: new Date()
                  }
                : test
            )
          }
        : suite
    ))
  }

  const runTestSuite = async (suiteId: string) => {
    const suite = testSuites.find(s => s.id === suiteId)
    if (!suite) return

    // Marcar suíte como executando
    setTestSuites(prev => prev.map(s => 
      s.id === suiteId 
        ? { ...s, status: 'running' as const }
        : s
    ))

    // Executar testes sequencialmente
    for (const test of suite.tests) {
      await runSingleTest(suiteId, test.id)
      // Pequena pausa entre testes para melhor UX
      await new Promise(resolve => setTimeout(resolve, 200))
    }

    // Marcar suíte como completa
    setTestSuites(prev => prev.map(s => 
      s.id === suiteId 
        ? { ...s, status: 'completed' as const }
        : s
    ))
  }

  const runAllTests = async () => {
    setIsRunningAll(true)
    
    // Executar todas as suítes sequencialmente
    for (const suite of testSuites) {
      await runTestSuite(suite.id)
    }
    
    setIsRunningAll(false)
  }

  const resetTests = () => {
    setTestSuites(prev => prev.map(suite => ({
      ...suite,
      status: 'idle' as const,
      tests: suite.tests.map(test => ({
        ...test,
        status: 'idle' as const,
        duration: undefined,
        result: undefined
      }))
    })))
  }

  const addTest = () => {
    if (!newTestName.trim() || !newTestDescription.trim()) return

    const newTest: Test = {
      id: `${selectedSuite}-${Date.now()}`,
      name: newTestName,
      description: newTestDescription,
      status: 'idle',
      createdAt: new Date(),
      category: newTestCategory || 'Custom',
      priority: newTestPriority
    }

    setTestSuites(prev => prev.map(suite => 
      suite.id === selectedSuite 
        ? { ...suite, tests: [...suite.tests, newTest] }
        : suite
    ))

    setNewTestName('')
    setNewTestDescription('')
    setNewTestCategory('')
    setNewTestPriority('medium')
  }

  const deleteTest = (suiteId: string, testId: string) => {
    if (confirm('Tem certeza que deseja excluir este teste?')) {
      setTestSuites(prev => prev.map(suite => 
        suite.id === suiteId 
          ? { ...suite, tests: suite.tests.filter(test => test.id !== testId) }
          : suite
      ))
    }
  }

  const addNewSuite = () => {
    const suiteName = prompt('Nome da nova suíte de testes:')
    if (!suiteName?.trim()) return

    const suiteDescription = prompt('Descrição da suíte (opcional):') || ''

    const newSuite: TestSuite = {
      id: Date.now().toString(),
      name: suiteName,
      description: suiteDescription,
      status: 'idle',
      tests: [],
      createdAt: new Date()
    }

    setTestSuites(prev => [...prev, newSuite])
    setSelectedSuite(newSuite.id)
    setExpandedSuites(prev => new Set([...prev, newSuite.id]))
  }

  const toggleSuiteExpansion = (suiteId: string) => {
    setExpandedSuites(prev => {
      const newSet = new Set(prev)
      if (newSet.has(suiteId)) {
        newSet.delete(suiteId)
      } else {
        newSet.add(suiteId)
      }
      return newSet
    })
  }

  const getStatusIcon = (status: Test['status']) => {
    switch (status) {
      case 'running':
        return <Clock className="h-4 w-4 text-blue-500 animate-spin" />
      case 'passed':
        return <CheckCircle className="h-4 w-4 text-green-500" />
      case 'failed':
        return <XCircle className="h-4 w-4 text-red-500" />
      default:
        return <div className="h-4 w-4 rounded-full bg-gray-300" />
    }
  }

  const getStatusBadge = (status: Test['status']) => {
    switch (status) {
      case 'running':
        return <Badge variant="secondary" className="bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200">Executando</Badge>
      case 'passed':
        return <Badge variant="default" className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">Passou</Badge>
      case 'failed':
        return <Badge variant="destructive">Falhou</Badge>
      default:
        return <Badge variant="outline">Aguardando</Badge>
    }
  }

  const getPriorityBadge = (priority: Test['priority']) => {
    switch (priority) {
      case 'critical':
        return <Badge variant="destructive" className="text-xs">Crítico</Badge>
      case 'high':
        return <Badge variant="default" className="bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200 text-xs">Alto</Badge>
      case 'medium':
        return <Badge variant="secondary" className="text-xs">Médio</Badge>
      case 'low':
        return <Badge variant="outline" className="text-xs">Baixo</Badge>
      default:
        return null
    }
  }

  const getTotalStats = () => {
    const allTests = testSuites.flatMap(suite => suite.tests)
    return {
      total: allTests.length,
      passed: allTests.filter(t => t.status === 'passed').length,
      failed: allTests.filter(t => t.status === 'failed').length,
      running: allTests.filter(t => t.status === 'running').length
    }
  }

  const getAverageExecutionTime = () => {
    const testsWithDuration = testSuites.flatMap(suite => suite.tests).filter(t => t.duration)
    if (testsWithDuration.length === 0) return 0
    const totalTime = testsWithDuration.reduce((acc, test) => acc + (test.duration || 0), 0)
    return Math.round(totalTime / testsWithDuration.length)
  }

  const getFilteredTests = () => {
    const allTests = testSuites.flatMap(suite => 
      suite.tests.map(test => ({ ...test, suiteName: suite.name, suiteId: suite.id }))
    )
    
    return allTests.filter(test => {
      const matchesSearch = test.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           test.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           test.category?.toLowerCase().includes(searchTerm.toLowerCase())
      
      const matchesFilter = filterStatus === 'all' || test.status === filterStatus
      
      return matchesSearch && matchesFilter
    })
  }

  const exportResults = () => {
    const results = testSuites.map(suite => ({
      suite: suite.name,
      description: suite.description,
      tests: suite.tests.map(test => ({
        name: test.name,
        description: test.description,
        status: test.status,
        duration: test.duration,
        result: test.result,
        category: test.category,
        priority: test.priority,
        lastRun: test.lastRun
      }))
    }))

    const dataStr = JSON.stringify(results, null, 2)
    const dataBlob = new Blob([dataStr], { type: 'application/json' })
    const url = URL.createObjectURL(dataBlob)
    const link = document.createElement('a')
    link.href = url
    link.download = `test-results-${new Date().toISOString().split('T')[0]}.json`
    link.click()
    URL.revokeObjectURL(url)
  }

  const stats = getTotalStats()
  const avgTime = getAverageExecutionTime()
  const filteredTests = getFilteredTests()

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 dark:from-gray-900 dark:to-gray-800">
      {/* Header */}
      <header className="bg-white dark:bg-gray-800 shadow-sm border-b sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-3">
              <div className="bg-gradient-to-r from-blue-500 to-purple-600 p-2 rounded-xl">
                <Target className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900 dark:text-white">TestApp Pro</h1>
                <p className="text-sm text-gray-500 dark:text-gray-400">Plataforma Completa de Testes Automatizados</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <Badge variant="outline" className="flex items-center space-x-1">
                <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                <span>Sistema Online</span>
              </Badge>
              
              <Button variant="outline" size="sm" onClick={exportResults}>
                <Download className="h-4 w-4 mr-2" />
                Exportar
              </Button>
              
              <Button variant="outline" size="sm">
                <Settings className="h-4 w-4 mr-2" />
                Configurações
              </Button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="bg-gradient-to-r from-blue-500 to-blue-600 text-white transform hover:scale-105 transition-transform">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total de Testes</CardTitle>
              <FileText className="h-4 w-4" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.total}</div>
              <p className="text-xs text-blue-100">Testes configurados</p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-r from-green-500 to-green-600 text-white transform hover:scale-105 transition-transform">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Testes Passaram</CardTitle>
              <CheckCircle className="h-4 w-4" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.passed}</div>
              <p className="text-xs text-green-100">Execução bem-sucedida</p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-r from-red-500 to-red-600 text-white transform hover:scale-105 transition-transform">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Testes Falharam</CardTitle>
              <XCircle className="h-4 w-4" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.failed}</div>
              <p className="text-xs text-red-100">Necessitam correção</p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-r from-orange-500 to-orange-600 text-white transform hover:scale-105 transition-transform">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Executando</CardTitle>
              <Timer className="h-4 w-4" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.running}</div>
              <p className="text-xs text-orange-100">Em andamento</p>
            </CardContent>
          </Card>
        </div>

        {/* Control Panel */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Zap className="h-5 w-5" />
              <span>Painel de Controle</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-4 items-center">
              <Button 
                onClick={runAllTests} 
                disabled={isRunningAll}
                className="bg-green-600 hover:bg-green-700"
              >
                <Play className="h-4 w-4 mr-2" />
                {isRunningAll ? 'Executando Todos...' : 'Executar Todos os Testes'}
              </Button>
              
              <Button 
                variant="outline" 
                onClick={resetTests}
                disabled={isRunningAll}
              >
                <RotateCcw className="h-4 w-4 mr-2" />
                Resetar Testes
              </Button>

              <Button 
                variant="outline" 
                onClick={addNewSuite}
                disabled={isRunningAll}
              >
                <Plus className="h-4 w-4 mr-2" />
                Nova Suíte
              </Button>

              <div className="flex items-center space-x-2 ml-auto">
                <div className="flex items-center space-x-2">
                  <Search className="h-4 w-4 text-gray-500" />
                  <Input
                    placeholder="Buscar testes..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-48"
                  />
                </div>
                
                <select 
                  value={filterStatus}
                  onChange={(e) => setFilterStatus(e.target.value as any)}
                  className="px-3 py-2 border rounded-md bg-white dark:bg-gray-700 dark:border-gray-600 text-sm"
                >
                  <option value="all">Todos</option>
                  <option value="passed">Passou</option>
                  <option value="failed">Falhou</option>
                  <option value="idle">Aguardando</option>
                </select>
              </div>

              {stats.total > 0 && (
                <div className="flex items-center space-x-4 w-full mt-4 pt-4 border-t">
                  <div className="flex items-center space-x-2">
                    <span className="text-sm text-gray-600">Taxa de Sucesso:</span>
                    <Badge variant={stats.passed / stats.total > 0.8 ? "default" : "destructive"}>
                      {Math.round((stats.passed / stats.total) * 100)}%
                    </Badge>
                  </div>
                  {avgTime > 0 && (
                    <div className="flex items-center space-x-2">
                      <span className="text-sm text-gray-600">Tempo Médio:</span>
                      <Badge variant="outline">{avgTime}ms</Badge>
                    </div>
                  )}
                  <div className="flex items-center space-x-2">
                    <span className="text-sm text-gray-600">Suítes Ativas:</span>
                    <Badge variant="secondary">{testSuites.length}</Badge>
                  </div>
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Main Content */}
        <Tabs defaultValue="suites" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="suites">Suítes de Teste</TabsTrigger>
            <TabsTrigger value="create">Criar Teste</TabsTrigger>
            <TabsTrigger value="results">Resultados</TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
          </TabsList>

          {/* Test Suites Tab */}
          <TabsContent value="suites" className="space-y-6">
            {testSuites.map((suite) => (
              <Card key={suite.id} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <div className="flex items-center space-x-2">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => toggleSuiteExpansion(suite.id)}
                          className="p-1"
                        >
                          {expandedSuites.has(suite.id) ? 
                            <ChevronUp className="h-4 w-4" /> : 
                            <ChevronDown className="h-4 w-4" />
                          }
                        </Button>
                        <BarChart3 className="h-5 w-5" />
                        <CardTitle>{suite.name}</CardTitle>
                      </div>
                      <CardDescription className="mt-1">
                        {suite.description && `${suite.description} • `}
                        {suite.tests.length} testes configurados • 
                        {suite.tests.filter(t => t.status === 'passed').length} passaram • 
                        {suite.tests.filter(t => t.status === 'failed').length} falharam
                      </CardDescription>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Button 
                        size="sm" 
                        onClick={() => runTestSuite(suite.id)}
                        disabled={suite.status === 'running' || isRunningAll}
                        className="bg-blue-600 hover:bg-blue-700"
                      >
                        <Play className="h-4 w-4 mr-2" />
                        {suite.status === 'running' ? 'Executando...' : 'Executar Suíte'}
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                
                {expandedSuites.has(suite.id) && (
                  <CardContent>
                    <div className="space-y-3">
                      {suite.tests.map((test) => (
                        <div 
                          key={test.id} 
                          className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors"
                        >
                          <div className="flex items-center space-x-3 flex-1">
                            {getStatusIcon(test.status)}
                            <div className="flex-1">
                              <div className="flex items-center space-x-2 mb-1">
                                <h4 className="font-medium text-gray-900 dark:text-white">{test.name}</h4>
                                {test.priority && getPriorityBadge(test.priority)}
                                {test.category && (
                                  <Badge variant="outline" className="text-xs">{test.category}</Badge>
                                )}
                              </div>
                              <p className="text-sm text-gray-500 dark:text-gray-400">{test.description}</p>
                              {test.duration && (
                                <p className="text-xs text-gray-400">
                                  Executado em {test.duration}ms • {test.lastRun?.toLocaleTimeString()}
                                </p>
                              )}
                              {test.result && (
                                <p className="text-xs text-gray-600 dark:text-gray-300 mt-1 p-2 bg-white dark:bg-gray-800 rounded border-l-4 border-l-blue-500">
                                  {test.result}
                                </p>
                              )}
                            </div>
                          </div>
                          <div className="flex items-center space-x-2">
                            {getStatusBadge(test.status)}
                            <Button 
                              size="sm" 
                              variant="outline"
                              onClick={() => runSingleTest(suite.id, test.id)}
                              disabled={test.status === 'running' || isRunningAll}
                            >
                              <Play className="h-3 w-3" />
                            </Button>
                            <Button 
                              size="sm" 
                              variant="outline"
                              onClick={() => deleteTest(suite.id, test.id)}
                              className="text-red-600 hover:text-red-700"
                              disabled={isRunningAll}
                            >
                              <Trash2 className="h-3 w-3" />
                            </Button>
                          </div>
                        </div>
                      ))}
                      
                      {suite.tests.length === 0 && (
                        <div className="text-center py-8 text-gray-500">
                          <FileText className="h-8 w-8 mx-auto mb-2 opacity-50" />
                          <p>Nenhum teste configurado nesta suíte</p>
                          <p className="text-sm">Use a aba "Criar Teste" para adicionar novos testes</p>
                        </div>
                      )}
                    </div>
                  </CardContent>
                )}
              </Card>
            ))}
          </TabsContent>

          {/* Create Test Tab */}
          <TabsContent value="create">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Plus className="h-5 w-5" />
                  <span>Criar Novo Teste</span>
                </CardTitle>
                <CardDescription>
                  Adicione um novo teste à sua suíte selecionada
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium mb-2 block">Suíte de Teste</label>
                    <select 
                      value={selectedSuite}
                      onChange={(e) => setSelectedSuite(e.target.value)}
                      className="w-full p-2 border rounded-md bg-white dark:bg-gray-700 dark:border-gray-600"
                    >
                      {testSuites.map((suite) => (
                        <option key={suite.id} value={suite.id}>{suite.name}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="text-sm font-medium mb-2 block">Prioridade</label>
                    <select 
                      value={newTestPriority}
                      onChange={(e) => setNewTestPriority(e.target.value as Test['priority'])}
                      className="w-full p-2 border rounded-md bg-white dark:bg-gray-700 dark:border-gray-600"
                    >
                      <option value="low">Baixa</option>
                      <option value="medium">Média</option>
                      <option value="high">Alta</option>
                      <option value="critical">Crítica</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium mb-2 block">Nome do Teste</label>
                    <Input
                      value={newTestName}
                      onChange={(e) => setNewTestName(e.target.value)}
                      placeholder="Ex: Teste de Login, Validação de Email, etc."
                    />
                  </div>

                  <div>
                    <label className="text-sm font-medium mb-2 block">Categoria</label>
                    <Input
                      value={newTestCategory}
                      onChange={(e) => setNewTestCategory(e.target.value)}
                      placeholder="Ex: API, UI/UX, Performance, Security"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-sm font-medium mb-2 block">Descrição</label>
                  <Textarea
                    value={newTestDescription}
                    onChange={(e) => setNewTestDescription(e.target.value)}
                    placeholder="Descreva detalhadamente o que este teste irá verificar..."
                    rows={3}
                  />
                </div>

                <Button 
                  onClick={addTest} 
                  className="w-full"
                  disabled={!newTestName.trim() || !newTestDescription.trim()}
                >
                  <Save className="h-4 w-4 mr-2" />
                  Criar Teste
                </Button>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Results Tab */}
          <TabsContent value="results">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Resultados dos Testes</CardTitle>
                    <CardDescription>
                      Histórico detalhado de execução dos testes ({filteredTests.length} resultados)
                    </CardDescription>
                  </div>
                  <Button variant="outline" onClick={exportResults}>
                    <Download className="h-4 w-4 mr-2" />
                    Exportar Resultados
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {filteredTests.filter(test => test.result).map(test => (
                    <div key={test.id} className="p-4 border rounded-lg hover:shadow-md transition-shadow">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center space-x-2">
                          {getStatusIcon(test.status)}
                          <h4 className="font-medium">{test.name}</h4>
                          <Badge variant="outline" className="text-xs">{test.suiteName}</Badge>
                          {test.priority && getPriorityBadge(test.priority)}
                          {test.category && (
                            <Badge variant="outline" className="text-xs">{test.category}</Badge>
                          )}
                        </div>
                        {getStatusBadge(test.status)}
                      </div>
                      <p className="text-sm text-gray-600 mb-2">{test.description}</p>
                      <p className="text-sm bg-gray-50 dark:bg-gray-700 p-3 rounded border-l-4 border-l-blue-500">
                        {test.result}
                      </p>
                      {test.duration && (
                        <div className="flex items-center justify-between text-xs text-gray-500 mt-2 pt-2 border-t">
                          <span>Tempo de execução: {test.duration}ms</span>
                          <span>Executado em: {test.lastRun?.toLocaleString()}</span>
                        </div>
                      )}
                    </div>
                  ))}
                  
                  {filteredTests.filter(test => test.result).length === 0 && (
                    <div className="text-center py-12">
                      <AlertTriangle className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                        {searchTerm || filterStatus !== 'all' ? 'Nenhum resultado encontrado' : 'Nenhum resultado ainda'}
                      </h3>
                      <p className="text-gray-500 dark:text-gray-400 mb-4">
                        {searchTerm || filterStatus !== 'all' 
                          ? 'Tente ajustar os filtros de busca'
                          : 'Execute alguns testes para ver os resultados aqui'
                        }
                      </p>
                      {!searchTerm && filterStatus === 'all' && (
                        <Button onClick={runAllTests} disabled={isRunningAll}>
                          <Play className="h-4 w-4 mr-2" />
                          Executar Todos os Testes
                        </Button>
                      )}
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Analytics Tab */}
          <TabsContent value="analytics">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <TrendingUp className="h-5 w-5" />
                    <span>Métricas de Performance</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span>Taxa de Sucesso</span>
                    <span className="font-bold text-lg">
                      {stats.total > 0 ? Math.round((stats.passed / stats.total) * 100) : 0}%
                    </span>
                  </div>
                  <Progress value={stats.total > 0 ? (stats.passed / stats.total) * 100 : 0} className="h-2" />
                  
                  <div className="flex justify-between items-center">
                    <span>Cobertura de Testes</span>
                    <span className="font-bold text-lg">
                      {Math.min(100, Math.round((stats.total / 25) * 100))}%
                    </span>
                  </div>
                  <Progress value={Math.min(100, (stats.total / 25) * 100)} className="h-2" />
                  
                  <div className="flex justify-between items-center">
                    <span>Tempo Médio de Execução</span>
                    <span className="font-bold text-lg">{avgTime}ms</span>
                  </div>
                  <Progress value={avgTime > 0 ? Math.min(100, (avgTime / 3000) * 100) : 0} className="h-2" />

                  <div className="flex justify-between items-center">
                    <span>Testes Críticos</span>
                    <span className="font-bold text-lg">
                      {testSuites.flatMap(s => s.tests).filter(t => t.priority === 'critical').length}
                    </span>
                  </div>
                  <Progress 
                    value={testSuites.flatMap(s => s.tests).filter(t => t.priority === 'critical').length / Math.max(1, stats.total) * 100} 
                    className="h-2" 
                  />
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Activity className="h-5 w-5" />
                    <span>Estatísticas Gerais</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="text-center p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                      <div className="text-2xl font-bold text-blue-600">{testSuites.length}</div>
                      <div className="text-sm text-gray-600">Suítes Ativas</div>
                    </div>
                    <div className="text-center p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                      <div className="text-2xl font-bold text-green-600">{stats.total}</div>
                      <div className="text-sm text-gray-600">Total de Testes</div>
                    </div>
                    <div className="text-center p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
                      <div className="text-2xl font-bold text-purple-600">
                        {testSuites.reduce((acc, suite) => acc + suite.tests.filter(t => t.duration).length, 0)}
                      </div>
                      <div className="text-sm text-gray-600">Testes Executados</div>
                    </div>
                    <div className="text-center p-4 bg-orange-50 dark:bg-orange-900/20 rounded-lg">
                      <div className="text-2xl font-bold text-orange-600">
                        {Math.round(
                          testSuites.reduce((acc, suite) => 
                            acc + suite.tests.reduce((testAcc, test) => testAcc + (test.duration || 0), 0), 0
                        ))}ms
                      </div>
                      <div className="text-sm text-gray-600">Tempo Total</div>
                    </div>
                  </div>
                  
                  <div className="mt-6 space-y-4">
                    <div className="p-4 bg-gradient-to-r from-indigo-50 to-purple-50 dark:from-indigo-900/20 dark:to-purple-900/20 rounded-lg">
                      <h4 className="font-semibold mb-2 flex items-center">
                        <Database className="h-4 w-4 mr-2" />
                        Resumo da Sessão
                      </h4>
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                          <span className="text-gray-600">Testes Criados:</span>
                          <span className="font-semibold ml-2">{stats.total}</span>
                        </div>
                        <div>
                          <span className="text-gray-600">Taxa de Sucesso:</span>
                          <span className="font-semibold ml-2">
                            {stats.total > 0 ? Math.round((stats.passed / stats.total) * 100) : 0}%
                          </span>
                        </div>
                        <div>
                          <span className="text-gray-600">Suítes Ativas:</span>
                          <span className="font-semibold ml-2">{testSuites.length}</span>
                        </div>
                        <div>
                          <span className="text-gray-600">Status:</span>
                          <span className="font-semibold ml-2 text-green-600">Operacional</span>
                        </div>
                      </div>
                    </div>

                    <div className="p-4 bg-gradient-to-r from-cyan-50 to-blue-50 dark:from-cyan-900/20 dark:to-blue-900/20 rounded-lg">
                      <h4 className="font-semibold mb-2">Distribuição por Prioridade</h4>
                      <div className="space-y-2">
                        {['critical', 'high', 'medium', 'low'].map(priority => {
                          const count = testSuites.flatMap(s => s.tests).filter(t => t.priority === priority).length
                          const percentage = stats.total > 0 ? (count / stats.total) * 100 : 0
                          return (
                            <div key={priority} className="flex items-center justify-between text-sm">
                              <span className="capitalize">{priority === 'critical' ? 'Crítico' : priority === 'high' ? 'Alto' : priority === 'medium' ? 'Médio' : 'Baixo'}:</span>
                              <div className="flex items-center space-x-2">
                                <span>{count}</span>
                                <div className="w-16 h-2 bg-gray-200 rounded-full">
                                  <div 
                                    className="h-2 bg-blue-500 rounded-full" 
                                    style={{ width: `${percentage}%` }}
                                  />
                                </div>
                              </div>
                            </div>
                          )
                        })}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  )
}