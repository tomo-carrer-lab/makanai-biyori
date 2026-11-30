CREATE TABLE `reports` (
	`day` text NOT NULL,
	`device` text NOT NULL,
	`meal` text NOT NULL,
	`kind` text NOT NULL,
	`band` text NOT NULL,
	`sex` text NOT NULL,
	PRIMARY KEY(`day`, `device`, `meal`, `kind`)
);
--> statement-breakpoint
CREATE INDEX `reports_day_meal` ON `reports` (`day`,`meal`,`kind`);