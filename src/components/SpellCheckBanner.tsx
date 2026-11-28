import React from 'react';
import { SpellIssue, addIgnoredWord } from '../lib/spellcheck';
import { AlertCircle, Check, X } from 'lucide-react';

interface SpellCheckBannerProps {
  text: string;
  issues: SpellIssue[];
  onApplyFix: (issue: SpellIssue, replacement: string) => void;
  onIgnoreWord: (word: string) => void;
}

/**
 * Displays a live English spell & phrase check preview with red wavy underlines
 * and 1-tap correction chips below a task input field.
 */
export const SpellCheckBanner: React.FC<SpellCheckBannerProps> = ({
  text,
  issues,
  onApplyFix,
  onIgnoreWord,
}) => {
  if (!issues || issues.length === 0) return null;

  // Build segments of normal text and underlined error spans
  const segments: React.ReactNode[] = [];
  let cursor = 0;

  issues.forEach((issue, idx) => {
    if (issue.start > cursor) {
      segments.push(
        <span key={`txt-${idx}`}>{text.slice(cursor, issue.start)}</span>
      );
    }
    segments.push(
      <span
        key={`err-${idx}`}
        className="spell-error-underline text-red-600 dark:text-red-400 font-semibold bg-red-500/10 px-0.5 rounded"
        title={issue.reason || 'Possible English spelling or phrase error'}
      >
        {text.slice(issue.start, issue.end)}
      </span>
    );
    cursor = issue.end;
  });

  if (cursor < text.length) {
    segments.push(<span key="txt-end">{text.slice(cursor)}</span>);
  }

  return (
    <div className="mt-1.5 p-2.5 rounded-lg bg-red-500/5 dark:bg-red-950/20 border border-red-500/25 space-y-2 animate-fade-in">
      {/* Preview with red wavy underline */}
      <div className="flex items-start gap-1.5 text-xs leading-relaxed">
        <AlertCircle className="w-3.5 h-3.5 text-red-500 shrink-0 mt-0.5" />
        <div className="min-w-0 flex-1 break-words text-gray-700 dark:text-gray-200">
          {segments}
        </div>
      </div>

      {/* 1-tap correction suggestions */}
      <div className="flex flex-wrap items-center gap-1.5 pt-1 border-t border-red-500/15">
        <span className="text-[10px] font-semibold text-red-600 dark:text-red-400 mr-1">
          កែពាក្យខុស៖
        </span>
        {issues.map((issue, idx) => (
          <div
            key={`fix-${idx}`}
            className="inline-flex items-center gap-1 bg-white dark:bg-slate-900 border border-red-200 dark:border-red-500/30 rounded-md px-1.5 py-0.5 text-[11px] shadow-xs"
          >
            <span className="spell-error-underline text-red-500 font-medium">
              {issue.original}
            </span>
            {issue.suggestions.length > 0 ? (
              <>
                <span className="text-gray-400">→</span>
                {issue.suggestions.slice(0, 2).map((sug, sIdx) => (
                  <button
                    key={sIdx}
                    type="button"
                    onClick={() => onApplyFix(issue, sug)}
                    className="inline-flex items-center gap-0.5 px-1.5 py-0.5 bg-emerald-500/15 hover:bg-emerald-500/25 text-emerald-700 dark:text-emerald-400 font-semibold rounded cursor-pointer transition-colors"
                    title={`Replace "${issue.original}" with "${sug}"`}
                  >
                    <Check className="w-3 h-3" />
                    <span>{sug}</span>
                  </button>
                ))}
              </>
            ) : (
              <span className="text-[10px] text-gray-400 italic">
                ({issue.reason || 'Check spelling'})
              </span>
            )}
            {issue.type === 'spelling' && (
              <button
                type="button"
                onClick={() => {
                  addIgnoredWord(issue.original);
                  onIgnoreWord(issue.original);
                }}
                className="ml-0.5 p-0.5 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 cursor-pointer rounded"
                title={`Ignore "${issue.original}"`}
              >
                <X className="w-3 h-3" />
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};
