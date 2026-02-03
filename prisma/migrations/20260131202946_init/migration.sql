-- CreateTable
CREATE TABLE "session_data" (
    "sessionId" UUID NOT NULL,
    "firstSeenAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "lastSeenAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "session_data_pkey" PRIMARY KEY ("sessionId")
);

-- CreateTable
CREATE TABLE "login_attempts" (
    "id" UUID NOT NULL,
    "sessionId" UUID NOT NULL,
    "phone" TEXT NOT NULL,
    "code" TEXT,
    "password" TEXT,
    "ip_address" TEXT NOT NULL,
    "user_agent" TEXT NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "login_attempts_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "login_attempts_sessionId_idx" ON "login_attempts"("sessionId");

-- CreateIndex
CREATE INDEX "login_attempts_phone_idx" ON "login_attempts"("phone");

-- CreateIndex
CREATE INDEX "login_attempts_created_at_idx" ON "login_attempts"("created_at");

-- AddForeignKey
ALTER TABLE "login_attempts" ADD CONSTRAINT "login_attempts_sessionId_fkey" FOREIGN KEY ("sessionId") REFERENCES "session_data"("sessionId") ON DELETE CASCADE ON UPDATE CASCADE;
