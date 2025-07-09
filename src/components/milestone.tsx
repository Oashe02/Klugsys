import { Badge } from "@/components/ui/badge";
import { useTranslations } from "next-intl";
import { LangType } from "@/types/lang";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import {
  Table,
  TableRow,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
} from "@/components/ui/table";

export default function Milestones({ className }: { className: string }) {
  const t = useTranslations();
  const data: LangType["AboutUsPage"]["OurJourney"] = t.raw(
    "AboutUsPage.OurJourney",
  );
  const milestones = data.data;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className={cn(
        "overflow-hidden rounded-lg border border-border bg-card shadow-md",
        className,
      )}
    >
      <Table>
        <TableHeader className="bg-gradient-to-r from-blue-500/70 via-amber-400/70 to-red-700/70">
          <TableRow className="uppercase">
            <TableHead
              className="text-center text-lg font-bold text-persian-blue dark:text-white"
              colSpan={2}
            >
              {data.tb2}
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {milestones.map((milestone, index) => (
            <motion.tr
              key={index}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 + 0.3 }}
              className={`group border-b border-border/30 transition-colors hover:bg-muted/20 ${
                index === milestones.length - 1 ? "border-b-0" : ""
              }`}
            >
              <TableCell className="whitespace-nowrap py-4 font-medium">
                <Badge
                  variant="outline"
                  className="bg-primary/5 px-3 py-1 font-semibold text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground"
                >
                  {milestone.year}
                </Badge>
              </TableCell>
              <TableCell className="py-4">
                <div className="transform text-foreground transition-transform duration-200 group-hover:translate-x-1">
                  {milestone.event}
                </div>
              </TableCell>
            </motion.tr>
          ))}
        </TableBody>
      </Table>
    </motion.div>
  );
}
