'use client'

import { useState } from 'react'
import { ClipboardList, ShieldCheck } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { useHealth, type HealthData } from '@/lib/health-context'

type HealthFormDialogProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
  onSaved?: () => void
}

export function HealthFormDialog({
  open,
  onOpenChange,
  onSaved,
}: HealthFormDialogProps) {
  const { healthData, saveHealthData } = useHealth()
  const [form, setForm] = useState<HealthData>(healthData ?? {})

  function update(field: keyof HealthData, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }))
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    saveHealthData(form)
    onOpenChange(false)
    onSaved?.()
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-lg">
        <DialogHeader>
          <div className="mb-2 flex size-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
            <ClipboardList className="size-6" />
          </div>
          <DialogTitle className="text-xl">Seus dados de saúde</DialogTitle>
          <DialogDescription className="leading-relaxed">
            Essas informações ajudam a triagem a ser mais precisa e cuidadosa
            com você. Preencha o que souber — todos os campos são opcionais.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div className="grid grid-cols-2 gap-4">
            <Field label="Idade" htmlFor="age">
              <Input
                id="age"
                inputMode="numeric"
                value={form.age ?? ''}
                onChange={(e) => update('age', e.target.value)}
                placeholder="anos"
              />
            </Field>
            <Field label="Sexo" htmlFor="sex">
              <Input
                id="sex"
                value={form.sex ?? ''}
                onChange={(e) => update('sex', e.target.value)}
                placeholder="F / M / Outro"
              />
            </Field>
            <Field label="Altura (cm)" htmlFor="height">
              <Input
                id="height"
                inputMode="numeric"
                value={form.height ?? ''}
                onChange={(e) => update('height', e.target.value)}
                placeholder="170"
              />
            </Field>
            <Field label="Peso (kg)" htmlFor="weight">
              <Input
                id="weight"
                inputMode="decimal"
                value={form.weight ?? ''}
                onChange={(e) => update('weight', e.target.value)}
                placeholder="68"
              />
            </Field>
            <Field label="Temperatura (°C)" htmlFor="temperature">
              <Input
                id="temperature"
                inputMode="decimal"
                value={form.temperature ?? ''}
                onChange={(e) => update('temperature', e.target.value)}
                placeholder="36.5"
              />
            </Field>
            <Field label="Freq. cardíaca (bpm)" htmlFor="heartRate">
              <Input
                id="heartRate"
                inputMode="numeric"
                value={form.heartRate ?? ''}
                onChange={(e) => update('heartRate', e.target.value)}
                placeholder="72"
              />
            </Field>
            <Field label="Pressão sistólica" htmlFor="systolic">
              <Input
                id="systolic"
                inputMode="numeric"
                value={form.systolic ?? ''}
                onChange={(e) => update('systolic', e.target.value)}
                placeholder="120"
              />
            </Field>
            <Field label="Pressão diastólica" htmlFor="diastolic">
              <Input
                id="diastolic"
                inputMode="numeric"
                value={form.diastolic ?? ''}
                onChange={(e) => update('diastolic', e.target.value)}
                placeholder="80"
              />
            </Field>
          </div>

          <Field label="Alergias" htmlFor="allergies">
            <Input
              id="allergies"
              value={form.allergies ?? ''}
              onChange={(e) => update('allergies', e.target.value)}
              placeholder="Ex.: penicilina, frutos do mar"
            />
          </Field>
          <Field label="Condições/doenças crônicas" htmlFor="conditions">
            <Textarea
              id="conditions"
              value={form.conditions ?? ''}
              onChange={(e) => update('conditions', e.target.value)}
              placeholder="Ex.: diabetes, hipertensão, asma"
              rows={2}
            />
          </Field>
          <Field label="Medicamentos em uso" htmlFor="medications">
            <Textarea
              id="medications"
              value={form.medications ?? ''}
              onChange={(e) => update('medications', e.target.value)}
              placeholder="Ex.: losartana 50mg"
              rows={2}
            />
          </Field>

          <p className="flex items-start gap-1.5 border-t pt-3 text-xs leading-relaxed text-muted-foreground">
            <ShieldCheck className="mt-0.5 size-3.5 shrink-0" aria-hidden />
            Demonstração — seus dados ficam apenas neste navegador, em nenhum
            servidor.
          </p>

          <DialogFooter className="gap-2 sm:gap-0">
            <Button
              type="button"
              variant="ghost"
              onClick={() => {
                onOpenChange(false)
                onSaved?.()
              }}
            >
              Pular por agora
            </Button>
            <Button type="submit">Salvar e continuar</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}

function Field({
  label,
  htmlFor,
  children,
}: {
  label: string
  htmlFor: string
  children: React.ReactNode
}) {
  return (
    <div className="flex flex-col gap-2">
      <Label htmlFor={htmlFor}>{label}</Label>
      {children}
    </div>
  )
}
