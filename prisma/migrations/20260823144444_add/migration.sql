-- AlterTable
ALTER TABLE `Task` ADD COLUMN `created_at` DATETIME(3) NULL,
    ADD COLUMN `due_date` DATETIME(3) NULL,
    ADD COLUMN `updated_at` DATETIME(3) NULL;
