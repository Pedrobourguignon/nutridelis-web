import { Sprout, Database, BookOpen } from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-6">
      {/* Hero */}
      <div className="mb-10 animate-fade-up">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10">
            <Sprout className="h-6 w-6 text-primary" />
          </div>
          <div>
            <h1 className="font-display text-3xl text-foreground">Nutridelis</h1>
            <p className="text-sm text-muted-foreground">Informações nutricionais inteligentes</p>
          </div>
        </div>
      </div>

      {/* About section */}
      <div className="mb-6 animate-fade-up" style={{ animationDelay: '100ms' }}>
        <div className="flex items-center gap-2 mb-3">
          <BookOpen className="h-4 w-4 text-primary" />
          <h2 className="font-display text-xl text-foreground">Sobre</h2>
        </div>
        <div className="rounded-2xl border border-border/60 bg-card p-5 space-y-3 text-sm leading-relaxed text-muted-foreground">
          <p>
            O Nutridelis é uma ferramenta de consulta nutricional baseada na Tabela Brasileira de
            Composição de Alimentos (TACO), desenvolvida pela UNICAMP.
          </p>
          <p>
            Com o Nutridelis você pode buscar informações nutricionais detalhadas de alimentos
            brasileiros e encontrar equivalências alimentares para substituições inteligentes.
          </p>
        </div>
      </div>

      {/* Data source */}
      <div className="animate-fade-up" style={{ animationDelay: '200ms' }}>
        <div className="flex items-center gap-2 mb-3">
          <Database className="h-4 w-4 text-terracotta" />
          <h2 className="font-display text-xl text-foreground">Fonte dos Dados</h2>
        </div>
        <div className="rounded-2xl border border-border/60 bg-card p-5 space-y-3 text-sm leading-relaxed text-muted-foreground">
          <p>
            Todos os dados nutricionais são extraídos da Tabela TACO, que contém informações
            de 597 alimentos com 25 nutrientes cada, normalizados para 100g.
          </p>
          <p className="text-xs text-muted-foreground/60 border-t border-border/40 pt-3">
            NEPA-UNICAMP. Tabela brasileira de composição de alimentos (TACO). 4ª edição revisada e ampliada. Campinas, 2011.
          </p>
        </div>
      </div>
    </div>
  );
}
