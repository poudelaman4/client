import { useState, useEffect } from "react";

import {
  Play,
  Pause,
  Square,
  Plus,
  Clock3,
  RotateCcw,
} from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";

import { Button } from "@/components/ui/button";

import { Input } from "@/components/ui/input";

import { Label } from "@/components/ui/label";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import { Badge } from "@/components/ui/badge";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import { projects } from "@/data/projects";

import { timelogs as initialLogs } from "@/data/timelogs";

export default function TimeTracking() {
  const [logs, setLogs] = useState(initialLogs);

  const [time, setTime] = useState(0);

  const [isActive, setIsActive] = useState(false);

  const [isPaused, setIsPaused] = useState(false);

  const [editingLogId, setEditingLogId] = useState(null);

  const [task, setTask] = useState("");

  const [client, setClient] = useState("");

  const [project, setProject] = useState("");

  const [rate, setRate] = useState("");

  const [date, setDate] = useState(
    new Date().toISOString().split("T")[0]
  );

  useEffect(() => {
    let interval = null;

    if (isActive && !isPaused) {
      interval = setInterval(() => {
        setTime((prev) => prev + 1);
      }, 1000);
    }

    return () => clearInterval(interval);
  }, [isActive, isPaused]);

  const formatTime = (seconds) => {
    const hrs = Math.floor(seconds / 3600);

    const mins = Math.floor((seconds % 3600) / 60);

    const secs = seconds % 60;

    return `${hrs
      .toString()
      .padStart(2, "0")}:${mins
      .toString()
      .padStart(2, "0")}:${secs
      .toString()
      .padStart(2, "0")}`;
  };

  const timeToSeconds = (timeString) => {
    const parts = timeString.split(":").map(Number);

    return parts[0] * 3600 + parts[1] * 60 + parts[2];
  };

  const calculateEarned = (seconds, hourlyRate) => {
    return ((seconds / 3600) * hourlyRate).toFixed(2);
  };

  const clients = [
    ...new Set(projects.map((p) => p.client)),
  ];

  const filteredProjects = projects.filter(
    (p) => p.client === client
  );

  const canStart =
    task && client && project && rate;

  const handleStart = () => {
    if (!canStart) return;

    setIsActive(true);

    setIsPaused(false);
  };

  const handlePause = () => {
    setIsPaused(true);
  };

  const handleResume = () => {
    setIsPaused(false);
  };

  const handleStop = () => {
    if (time <= 0) return;

    const formattedDuration = formatTime(time);

    if (editingLogId) {
      setLogs((prev) =>
        prev.map((log) =>
          log.id === editingLogId
            ? {
                ...log,
                duration: formattedDuration,
                rate: Number(rate),
                task,
                project,
                client,
                date,
              }
            : log
        )
      );
    } else {
      const newLog = {
        id: Date.now(),
        project,
        task,
        client,
        date,
        duration: formattedDuration,
        rate: Number(rate),
        status: "Unbilled",
      };

      setLogs((prev) => [newLog, ...prev]);
    }

    resetTimer();
  };

  const resetTimer = () => {
    setTime(0);

    setIsActive(false);

    setIsPaused(false);

    setEditingLogId(null);

    setTask("");

    setClient("");

    setProject("");

    setRate("");

    setDate(
      new Date().toISOString().split("T")[0]
    );
  };

  const resumeLog = (log) => {
    setEditingLogId(log.id);

    setTask(log.task);

    setClient(log.client);

    setProject(log.project);

    setRate(log.rate);

    setDate(log.date);

    setTime(timeToSeconds(log.duration));

    setIsActive(true);

    setIsPaused(false);
  };

  return (
    <div className="space-y-8 p-6">
      {/* HEADER */}
      <div>
        <h1 className="text-3xl font-bold text-black">
          Time Tracking
        </h1>

        <p className="text-slate-500 mt-2">
          Track billable engineering hours
        </p>
      </div>

      {/* TOP */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* TIMER */}
        <Card className="xl:col-span-2 border border-blue-100 shadow-xl rounded-3xl overflow-hidden">
          <CardContent className="p-8 space-y-8">
            {/* TIMER DISPLAY */}
            <div className="flex flex-col items-center justify-center text-center">
              <Badge className="bg-blue-50 text-blue-600 border-none px-4 py-1 font-semibold">
                {isActive
                  ? isPaused
                    ? "Paused"
                    : "Tracking"
                  : "Ready"}
              </Badge>

              <div className="text-7xl font-bold tracking-tight text-black mt-5 tabular-nums">
                {formatTime(time)}
              </div>
            </div>

            {/* FORM */}
            <div className="grid md:grid-cols-2 gap-5">
              <div className="space-y-2 md:col-span-2">
                <Label className="text-slate-500">
                  Task Description
                </Label>

                <Input
                  value={task}
                  onChange={(e) =>
                    setTask(e.target.value)
                  }
                  placeholder="Landing page redesign"
                  disabled={isActive}
                  className="h-12 rounded-xl border-slate-200"
                />
              </div>

              {/* CLIENT */}
              <div className="space-y-2">
                <Label className="text-slate-500">
                  Client
                </Label>

                <Select
                  value={client}
                  onValueChange={(value) => {
                    setClient(value);

                    setProject("");
                  }}
                  disabled={isActive}
                >
                  <SelectTrigger className="h-12 rounded-xl">
                    <SelectValue placeholder="Select Client" />
                  </SelectTrigger>

                  <SelectContent>
                    {clients.map((client) => (
                      <SelectItem
                        key={client}
                        value={client}
                      >
                        {client}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* PROJECT */}
              <div className="space-y-2">
                <Label className="text-slate-500">
                  Project
                </Label>

                <Select
                  value={project}
                  onValueChange={setProject}
                  disabled={!client || isActive}
                >
                  <SelectTrigger className="h-12 rounded-xl">
                    <SelectValue placeholder="Select Project" />
                  </SelectTrigger>

                  <SelectContent>
                    {filteredProjects.map((proj) => (
                      <SelectItem
                        key={proj.id}
                        value={proj.name}
                      >
                        {proj.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* RATE */}
              <div className="space-y-2">
                <Label className="text-slate-500">
                  Hourly Rate ($)
                </Label>

                <Input
                  type="number"
                  value={rate}
                  onChange={(e) =>
                    setRate(e.target.value)
                  }
                  disabled={isActive}
                  placeholder="50"
                  className="h-12 rounded-xl"
                />
              </div>

              {/* DATE */}
              <div className="space-y-2">
                <Label className="text-slate-500">
                  Date
                </Label>

                <Input
                  type="date"
                  value={date}
                  disabled={isActive}
                  onChange={(e) =>
                    setDate(e.target.value)
                  }
                  className="h-12 rounded-xl"
                />
              </div>
            </div>

            {/* ACTIONS */}
            <div className="flex gap-4">
              {!isActive ? (
                <Button
                  disabled={!canStart}
                  onClick={handleStart}
                  className="flex-1 h-14 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white text-base font-bold"
                >
                  <Play className="mr-2 h-5 w-5 fill-current" />
                  Start Timer
                </Button>
              ) : (
                <>
                  {!isPaused ? (
                    <Button
                      onClick={handlePause}
                      className="flex-1 h-14 rounded-2xl bg-black hover:bg-slate-800 text-white"
                    >
                      <Pause className="mr-2 h-5 w-5 fill-current" />
                      Pause
                    </Button>
                  ) : (
                    <Button
                      onClick={handleResume}
                      className="flex-1 h-14 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white"
                    >
                      <Play className="mr-2 h-5 w-5 fill-current" />
                      Resume
                    </Button>
                  )}

                  <Button
                    onClick={handleStop}
                    className="flex-1 h-14 rounded-2xl bg-red-500 hover:bg-red-600 text-white"
                  >
                    <Square className="mr-2 h-5 w-5 fill-current" />
                    Save
                  </Button>
                </>
              )}
            </div>
          </CardContent>
        </Card>

        {/* SUMMARY */}
        <Card className="border border-blue-100 shadow-xl rounded-3xl">
          <CardContent className="p-8 space-y-6">
            <div>
              <p className="text-slate-500 text-sm">
                Today's Hours
              </p>

              <h2 className="text-5xl font-bold mt-2 text-black">
                {(
                  logs.reduce(
                    (acc, log) =>
                      acc +
                      timeToSeconds(log.duration),
                    0
                  ) / 3600
                ).toFixed(1)}h
              </h2>
            </div>

            <div>
              <p className="text-slate-500 text-sm">
                Total Earnings
              </p>

              <h2 className="text-5xl font-bold mt-2 text-blue-600">
                $
                {logs
                  .reduce(
                    (acc, log) =>
                      acc +
                      Number(
                        calculateEarned(
                          timeToSeconds(
                            log.duration
                          ),
                          log.rate
                        )
                      ),
                    0
                  )
                  .toFixed(0)}
              </h2>
            </div>

            <div className="pt-4 border-t">
              <div className="flex items-center gap-3">
                <Clock3 className="h-5 w-5 text-blue-500" />

                <p className="font-medium text-black">
                  {logs.length} sessions tracked
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* TABLE */}
      <Card className="border border-blue-100 shadow-xl rounded-3xl overflow-hidden">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader className="bg-slate-50">
              <TableRow>
                <TableHead>
                  Task
                </TableHead>

                <TableHead>
                  Client
                </TableHead>

                <TableHead>
                  Project
                </TableHead>

                <TableHead>
                  Duration
                </TableHead>

                <TableHead>
                  Rate
                </TableHead>

                <TableHead>
                  Earned
                </TableHead>

                <TableHead>
                  Status
                </TableHead>

                <TableHead className="text-right">
                  Action
                </TableHead>
              </TableRow>
            </TableHeader>

            <TableBody>
              {logs.map((log) => (
                <TableRow
                  key={log.id}
                  className="hover:bg-blue-50/30"
                >
                  <TableCell className="font-semibold text-black">
                    {log.task}
                  </TableCell>

                  <TableCell>
                    {log.client}
                  </TableCell>

                  <TableCell>
                    {log.project}
                  </TableCell>

                  <TableCell className="font-mono font-semibold">
                    {log.duration}
                  </TableCell>

                  <TableCell>
                    ${log.rate}/hr
                  </TableCell>

                  <TableCell className="font-bold text-blue-600">
                    $
                    {calculateEarned(
                      timeToSeconds(
                        log.duration
                      ),
                      log.rate
                    )}
                  </TableCell>

                  <TableCell>
                    <Badge
                      className={
                        log.status === "Billed"
                          ? "bg-blue-600 text-white"
                          : "bg-black text-white"
                      }
                    >
                      {log.status}
                    </Badge>
                  </TableCell>

                  <TableCell className="text-right">
                    <Button
                      size="sm"
                      variant="outline"
                      className="rounded-xl"
                      onClick={() =>
                        resumeLog(log)
                      }
                    >
                      <RotateCcw className="h-4 w-4 mr-2" />
                      Resume
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </Card>
    </div>
  );
}