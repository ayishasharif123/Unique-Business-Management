"use client";

import React, { useEffect, useState } from "react";
import { Card, CardHeader, CardTitle } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Activity } from "lucide-react";

export default function ActivityLogsPage() {
  const [logs, setLogs] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchLogs = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/activity-logs");
      const data = await res.json();
      if (data.logs) setLogs(data.logs);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLogs();
  }, []);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-black text-white">System Audit & Activity Logs</h1>
        <p className="text-xs text-gray-400">Security audit log tracking user actions, entity creation, stock edits, and financial operations.</p>
      </div>

      <Card glow="emerald">
        <CardHeader>
          <CardTitle>Security Audit Feed</CardTitle>
          <Badge variant="purple">{logs.length} Recent Log Entries</Badge>
        </CardHeader>

        {loading ? (
          <p className="text-xs text-gray-400 py-6">Loading audit stream...</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-ubm-dark-950 text-gray-400 uppercase font-bold border-b border-ubm-dark-700">
                <tr>
                  <th className="p-3.5">Action Executed</th>
                  <th className="p-3.5">Module</th>
                  <th className="p-3.5">Details</th>
                  <th className="p-3.5">Timestamp</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-ubm-dark-700/60">
                {logs.map((l) => (
                  <tr key={l.id} className="hover:bg-ubm-dark-800/60 transition">
                    <td className="p-3.5 font-bold text-white">{l.action}</td>
                    <td className="p-3.5">
                      <Badge variant="info">{l.module}</Badge>
                    </td>
                    <td className="p-3.5 text-gray-300">{l.details || "N/A"}</td>
                    <td className="p-3.5 text-gray-400">{new Date(l.createdAt).toLocaleString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>
    </div>
  );
}
