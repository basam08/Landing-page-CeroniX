-- Fase 2: CRM, operaciones, facturas y Google Tasks. Solo añade tablas y columnas.

-- CreateEnum
CREATE TYPE "Department" AS ENUM ('DIRECCION', 'COMERCIAL', 'OPERACIONES', 'FINANZAS');

-- CreateEnum
CREATE TYPE "LeadStage" AS ENUM ('ENTRANTE', 'CUALIFICADO', 'DEMO_ENVIADA', 'LLAMADA', 'PROPUESTA', 'GANADO', 'PERDIDO');

-- CreateEnum
CREATE TYPE "LeadSource" AS ENUM ('WEB', 'WHATSAPP', 'OTRO');

-- CreateEnum
CREATE TYPE "Sector" AS ENUM ('B2B', 'LOCAL', 'REAL_ESTATE', 'EMPRESARIOS', 'INFOPRODUCTOS', 'OTRO');

-- CreateEnum
CREATE TYPE "ActivityKind" AS ENUM ('NOTA', 'LLAMADA', 'WHATSAPP', 'EMAIL', 'DEMO', 'ETAPA');

-- CreateEnum
CREATE TYPE "ServiceStatus" AS ENUM ('ACTIVO', 'PAUSADO', 'FINALIZADO');

-- CreateEnum
CREATE TYPE "ProjectStatus" AS ENUM ('ARRANQUE', 'MANTENIMIENTO', 'PAUSADO', 'CERRADO');

-- CreateEnum
CREATE TYPE "InvoiceStatus" AS ENUM ('PRESUPUESTO_APROBADO', 'PENDIENTE_COBRO', 'COBRADA');

-- AlterTable
ALTER TABLE "finance_entries" ADD COLUMN     "client_id" INTEGER,
ADD COLUMN     "invoice_id" INTEGER,
ADD COLUMN     "line" TEXT;

-- AlterTable
ALTER TABLE "tasks" ADD COLUMN     "completed_at" TIMESTAMPTZ(6),
ADD COLUMN     "department" "Department",
ADD COLUMN     "google_list_id" TEXT,
ADD COLUMN     "google_task_id" TEXT,
ADD COLUMN     "lead_id" INTEGER,
ADD COLUMN     "milestone_id" INTEGER,
ADD COLUMN     "notes" TEXT;

-- CreateTable
CREATE TABLE "business_lines" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "google_list_id" TEXT,

    CONSTRAINT "business_lines_pkey" PRIMARY KEY ("id")
);

-- Las tres líneas de negocio (antes de las claves foráneas: tasks.project ya usa estos ids)
INSERT INTO "business_lines" ("id", "name") VALUES
  ('servicios', 'Agencia Ceronix'),
  ('mentemprende', 'Mentemprende'),
  ('marca_personal', 'Marca Personal');

-- CreateTable
CREATE TABLE "leads" (
    "id" SERIAL NOT NULL,
    "name" TEXT,
    "company" TEXT,
    "email" TEXT,
    "phone" TEXT,
    "sector" "Sector" NOT NULL DEFAULT 'OTRO',
    "stage" "LeadStage" NOT NULL DEFAULT 'ENTRANTE',
    "source" "LeadSource" NOT NULL DEFAULT 'OTRO',
    "line" TEXT NOT NULL DEFAULT 'servicios',
    "budget" DECIMAL(12,2),
    "notes" TEXT,
    "qualified_at" TIMESTAMPTZ(6),
    "closed_at" TIMESTAMPTZ(6),
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "leads_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "lead_activities" (
    "id" SERIAL NOT NULL,
    "lead_id" INTEGER NOT NULL,
    "kind" "ActivityKind" NOT NULL,
    "text" TEXT NOT NULL,
    "url" TEXT,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "lead_activities_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "form_submissions" (
    "id" SERIAL NOT NULL,
    "email" TEXT NOT NULL,
    "sector" TEXT NOT NULL,
    "message" TEXT NOT NULL DEFAULT '',
    "ip_hash" TEXT NOT NULL,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "lead_id" INTEGER NOT NULL,

    CONSTRAINT "form_submissions_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "clients" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,
    "line" TEXT NOT NULL DEFAULT 'servicios',
    "service_status" "ServiceStatus" NOT NULL DEFAULT 'ACTIVO',
    "email" TEXT,
    "phone" TEXT,
    "notes" TEXT,
    "lead_id" INTEGER,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "clients_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "projects" (
    "id" SERIAL NOT NULL,
    "client_id" INTEGER NOT NULL,
    "name" TEXT NOT NULL,
    "line" TEXT NOT NULL DEFAULT 'servicios',
    "status" "ProjectStatus" NOT NULL DEFAULT 'ARRANQUE',
    "start_date" DATE NOT NULL,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "projects_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "milestones" (
    "id" SERIAL NOT NULL,
    "project_id" INTEGER NOT NULL,
    "position" INTEGER NOT NULL,
    "title" TEXT NOT NULL,
    "start_day" INTEGER NOT NULL,
    "end_day" INTEGER NOT NULL,
    "due_date" DATE NOT NULL,

    CONSTRAINT "milestones_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "invoices" (
    "id" SERIAL NOT NULL,
    "number" TEXT,
    "concept" TEXT NOT NULL,
    "line" TEXT NOT NULL DEFAULT 'servicios',
    "amount" DECIMAL(12,2) NOT NULL,
    "status" "InvoiceStatus" NOT NULL DEFAULT 'PRESUPUESTO_APROBADO',
    "issued_at" DATE,
    "paid_at" DATE,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "client_id" INTEGER,

    CONSTRAINT "invoices_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "maintenances" (
    "id" SERIAL NOT NULL,
    "client_id" INTEGER NOT NULL,
    "concept" TEXT NOT NULL,
    "monthly_amount" DECIMAL(12,2) NOT NULL,
    "active" BOOLEAN NOT NULL DEFAULT true,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "maintenances_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "leads_stage_idx" ON "leads"("stage");

-- CreateIndex
CREATE INDEX "leads_email_idx" ON "leads"("email");

-- CreateIndex
CREATE INDEX "lead_activities_lead_id_idx" ON "lead_activities"("lead_id");

-- CreateIndex
CREATE INDEX "form_submissions_ip_hash_created_at_idx" ON "form_submissions"("ip_hash", "created_at");

-- CreateIndex
CREATE UNIQUE INDEX "clients_lead_id_key" ON "clients"("lead_id");

-- CreateIndex
CREATE INDEX "projects_client_id_idx" ON "projects"("client_id");

-- CreateIndex
CREATE UNIQUE INDEX "milestones_project_id_position_key" ON "milestones"("project_id", "position");

-- CreateIndex
CREATE UNIQUE INDEX "finance_entries_invoice_id_key" ON "finance_entries"("invoice_id");

-- CreateIndex
CREATE INDEX "finance_entries_date_idx" ON "finance_entries"("date");

-- CreateIndex
CREATE INDEX "tasks_due_date_idx" ON "tasks"("due_date");

-- CreateIndex
CREATE INDEX "tasks_google_task_id_idx" ON "tasks"("google_task_id");

-- AddForeignKey
ALTER TABLE "tasks" ADD CONSTRAINT "tasks_project_fkey" FOREIGN KEY ("project") REFERENCES "business_lines"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "tasks" ADD CONSTRAINT "tasks_lead_id_fkey" FOREIGN KEY ("lead_id") REFERENCES "leads"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "tasks" ADD CONSTRAINT "tasks_milestone_id_fkey" FOREIGN KEY ("milestone_id") REFERENCES "milestones"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "leads" ADD CONSTRAINT "leads_line_fkey" FOREIGN KEY ("line") REFERENCES "business_lines"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "lead_activities" ADD CONSTRAINT "lead_activities_lead_id_fkey" FOREIGN KEY ("lead_id") REFERENCES "leads"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "form_submissions" ADD CONSTRAINT "form_submissions_lead_id_fkey" FOREIGN KEY ("lead_id") REFERENCES "leads"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "clients" ADD CONSTRAINT "clients_line_fkey" FOREIGN KEY ("line") REFERENCES "business_lines"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "clients" ADD CONSTRAINT "clients_lead_id_fkey" FOREIGN KEY ("lead_id") REFERENCES "leads"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "projects" ADD CONSTRAINT "projects_client_id_fkey" FOREIGN KEY ("client_id") REFERENCES "clients"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "projects" ADD CONSTRAINT "projects_line_fkey" FOREIGN KEY ("line") REFERENCES "business_lines"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "milestones" ADD CONSTRAINT "milestones_project_id_fkey" FOREIGN KEY ("project_id") REFERENCES "projects"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "finance_entries" ADD CONSTRAINT "finance_entries_line_fkey" FOREIGN KEY ("line") REFERENCES "business_lines"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "finance_entries" ADD CONSTRAINT "finance_entries_client_id_fkey" FOREIGN KEY ("client_id") REFERENCES "clients"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "finance_entries" ADD CONSTRAINT "finance_entries_invoice_id_fkey" FOREIGN KEY ("invoice_id") REFERENCES "invoices"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "invoices" ADD CONSTRAINT "invoices_client_id_fkey" FOREIGN KEY ("client_id") REFERENCES "clients"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "invoices" ADD CONSTRAINT "invoices_line_fkey" FOREIGN KEY ("line") REFERENCES "business_lines"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "maintenances" ADD CONSTRAINT "maintenances_client_id_fkey" FOREIGN KEY ("client_id") REFERENCES "clients"("id") ON DELETE CASCADE ON UPDATE CASCADE;
