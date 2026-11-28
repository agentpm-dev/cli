import React, { Children, useEffect, type ReactElement } from "react";
import OriginalOverview from "@/app/knowledge/[knowledgeId]/[version]/overview/page";
import { getKnowledge } from "./data";
import documents from "./documents.json";

const value = (v: unknown) =>
  typeof v === "string" || typeof v === "number" || typeof v === "boolean"
    ? String(v)
    : undefined;
const object = (v: unknown): Record<string, any> =>
  v && typeof v === "object" && !Array.isArray(v)
    ? (v as Record<string, any>)
    : {};
function Icon({ name = "file" }: { name?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
    >
      <path
        d={
          name === "file"
            ? "M14 3H6a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V8l-5-5Zm0 0v6h5M8 13h8M8 17h6"
            : name === "corpus"
              ? "M4 6c0-4 16-4 16 0s-16 4-16 0Zm0 0v12c0 4 16 4 16 0V6M4 12c0 4 16 4 16 0"
              : name === "search"
                ? "m21 21-5-5M18 10A8 8 0 1 1 2 10a8 8 0 0 1 16 0Z"
                : name === "chunk"
                  ? "M4 4h6v6H4V4Zm10 0h6v6h-6V4ZM4 14h6v6H4v-6Zm10 0h6v6h-6v-6Z"
                  : "M4 7h16M4 12h16M4 17h16M7 4v16M12 4v16M17 4v16"
        }
      />
    </svg>
  );
}
function Heading({
  title,
  subtitle,
  icon = "file",
}: {
  title: string;
  subtitle: string;
  icon?: string;
}) {
  return (
    <header className="semantic-heading">
      <span className="semantic-icon">
        <Icon name={icon} />
      </span>
      <div>
        <h2>{title}</h2>
        <p>{subtitle}</p>
      </div>
    </header>
  );
}
function Fact({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <span className="retrieval-fact">
      <span>{label}</span> {children}
    </span>
  );
}
function ContentFile({
  path,
  label,
  children,
}: {
  path: string;
  label: string;
  children?: React.ReactNode;
}) {
  return (
    <details className="content-file">
      <summary>
        <span className="file-icon">
          <Icon />
        </span>
        <span>
          <strong>{label}</strong>
          <span className="file-path">{path}</span>
        </span>
        <span className="inspect-label">
          Inspect <span aria-hidden="true">⌄</span>
        </span>
      </summary>
      <div className="file-content">{children}</div>
    </details>
  );
}
export default async function Overview(
  props: Parameters<typeof OriginalOverview>[0],
) {
  const original = (await OriginalOverview(props)) as ReactElement<{
    children: React.ReactNode;
  }>;
  const [technical, ...remaining] = Children.toArray(original.props.children);
  const k = getKnowledge();
  const raw = object(k.manifest.knowledge);
  const vector = raw.mode === "vector";
  const docs = Array.isArray(raw.documents) ? raw.documents : [];
  const corpus = object(raw.corpus),
    embedding = object(raw.embedding),
    retrieval = object(raw.retrieval);
  const indexes = Array.isArray(raw.indexes) ? raw.indexes : [];
  const rows = (list: any[]) =>
    list.map((doc, i) => {
      const path = typeof doc.path === "string" ? doc.path : "";
      const preview = (documents as Record<string, string>)[path];
      return (
        <details key={path || i} className="document-row">
          <summary>
            <span className="file-icon">
              <Icon />
            </span>
            <span className="document-label">
              <strong>{path.split("/").at(-1) || "Unnamed document"}</strong>
              <span>
                {[
                  doc.content_type,
                  typeof doc.bytes === "number" ? `${doc.bytes} B` : undefined,
                  doc.role,
                ]
                  .filter(Boolean)
                  .join(" · ")}
              </span>
            </span>
            <span className="inspect-label">
              Inspect <span aria-hidden="true">⌄</span>
            </span>
          </summary>
          <div className="document-inspect">
            {doc.description && <p>{doc.description}</p>}
            <code className="file-path">{path}</code>
            {preview ? (
              <>
                <p className="sample-note">
                  Local sample text for this design experiment; not fetched from
                  the Registry.
                </p>
                <pre>{preview}</pre>
              </>
            ) : (
              <p>
                Content preview is unavailable in this experiment. The declared
                path remains inspectable in the installed package.
              </p>
            )}
          </div>
        </details>
      );
    });
  return (
    <div id="knowledge-overview" className="min-w-0 space-y-8">
      {!vector ? (
        <section className="semantic-section context-section">
          <Heading
            title="Documents"
            subtitle="Authored content for direct contextual use."
          />
          <div className="document-list">
            {rows(docs.slice(0, 6))}
            {docs.length > 6 && (
              <details className="more-documents">
                <summary>
                  Show {docs.length - 6} more documents{" "}
                  <span aria-hidden="true">⌄</span>
                </summary>
                {rows(docs.slice(6))}
              </details>
            )}
          </div>
          <div className="context-usage">
            <span className="usage-label">Usage</span>
            <div>
              <p>
                <strong>Direct context</strong>
                {retrieval.strategy && (
                  <>
                    {" "}
                    <span className="separator">·</span>{" "}
                    <code>{retrieval.strategy}</code>
                  </>
                )}
              </p>
              <p>
                This package provides authored context for a consuming Runner to
                load as needed.
              </p>
              {(value(retrieval.default_top_k) ||
                value(retrieval.default_score_threshold) ||
                value(retrieval.return_citations)) && (
                <div className="retrieval-facts">
                  {value(retrieval.default_top_k) && (
                    <Fact label="Top K">{value(retrieval.default_top_k)}</Fact>
                  )}
                  {value(retrieval.default_score_threshold) && (
                    <Fact label="Score threshold">
                      {value(retrieval.default_score_threshold)}
                    </Fact>
                  )}
                  {value(retrieval.return_citations) && (
                    <Fact label="Citations">
                      {retrieval.return_citations
                        ? "Requested"
                        : "Not requested"}
                    </Fact>
                  )}
                </div>
              )}
            </div>
          </div>
        </section>
      ) : (
        <section className="semantic-section vector-section">
          <Heading
            title="Prepared vector corpus"
            subtitle="Content prepared for embedding-based retrieval."
            icon="corpus"
          />
          <ol
            className="corpus-shape"
            aria-label="Declared corpus organization; not a verified build pipeline"
          >
            {[
              ["Sources", "Original reference material", "file"],
              ["Chunks", "Prepared retrieval passages", "chunk"],
              ["Embeddings", "Vector representation", "corpus"],
              ["Indexes", "Declared retrieval format", "search"],
            ].map(([label, description, icon]) => (
              <li key={label}>
                <span className="shape-icon">
                  <Icon name={icon} />
                </span>
                <div>
                  <strong>{label}</strong>
                  <span>{description}</span>
                </div>
              </li>
            ))}
          </ol>
          <p className="shape-qualifier">
            Declared preparation stages; no working retrieval service or build
            run has been verified here.
          </p>
          <div className="vector-inspection">
            <section className="corpus-content">
              <h3>Content</h3>
              <p>
                {typeof corpus.source_count === "number"
                  ? `${corpus.source_count} declared sources`
                  : "Declared source material"}
                {typeof corpus.chunk_count === "number"
                  ? `, organized into ${corpus.chunk_count} chunks.`
                  : "."}
              </p>
              <details className="corpus-files">
                <summary>
                  Inspect corpus files <span aria-hidden="true">⌄</span>
                </summary>
                <p className="sample-note">
                  This experiment shows declarations only. Live source/chunk
                  content browsing requires a Registry file reader.
                </p>
                {corpus.sources_path && (
                  <ContentFile label="Sources" path={corpus.sources_path}>
                    <p>
                      The source inventory records the origin and identifiers of
                      the prepared material.
                    </p>
                    <p>
                      Actual source records are not available in this local
                      sample.
                    </p>
                  </ContentFile>
                )}
                {corpus.chunks_path && (
                  <ContentFile label="Chunks" path={corpus.chunks_path}>
                    <p>
                      Chunk records hold the prepared text and its source
                      mapping.
                    </p>
                    <p>
                      Actual chunk records are not available in this local
                      sample.
                    </p>
                  </ContentFile>
                )}
              </details>
            </section>
            <section className="retrieval-setup">
              <h3>Retrieval setup</h3>
              <strong className="embedding-model">
                {embedding.model || "Embedding model not declared"}
              </strong>
              <p className="embedding-meta">
                {[
                  embedding.provider,
                  embedding.metric
                    ? `${embedding.metric[0].toUpperCase() + embedding.metric.slice(1)} similarity`
                    : undefined,
                  typeof embedding.normalized === "boolean"
                    ? embedding.normalized
                      ? "Normalized"
                      : "Unnormalized"
                    : undefined,
                ]
                  .filter(Boolean)
                  .join(" · ")}
              </p>
              <div className="retrieval-facts">
                {value(retrieval.default_top_k) && (
                  <Fact label="Top K">{value(retrieval.default_top_k)}</Fact>
                )}
                {value(retrieval.default_score_threshold) && (
                  <Fact label="Score threshold">
                    {value(retrieval.default_score_threshold)}
                  </Fact>
                )}
                {value(retrieval.return_citations) && (
                  <Fact label="Citations">
                    {retrieval.return_citations ? "Requested" : "Not requested"}
                  </Fact>
                )}
                {indexes.length > 0 && (
                  <Fact label={indexes.length === 1 ? "Index" : "Indexes"}>
                    {[
                      ...new Set(indexes.map((i) => i.type).filter(Boolean)),
                    ].join(", ")}
                  </Fact>
                )}
              </div>
              <p className="readiness-note">
                A compatible query vector and Runner are required for local
                retrieval.
              </p>
            </section>
          </div>
        </section>
      )}
      <details className="technical-disclosure">
        <summary>
          <span className="technical-symbol" aria-hidden="true">{`{ }`}</span>
          <span>
            Technical details &amp; build metadata
            <small>
              File paths, hashes,{" "}
              {vector ? "embedding and index identifiers, " : ""}and provenance
            </small>
          </span>
          <span className="disclosure-chevron" aria-hidden="true">
            ⌄
          </span>
        </summary>
        <div className="technical-content">
          {technical}
          <HashTools />
        </div>
      </details>
      {raw.provenance === undefined && (
        <p className="missing-provenance">
          No build provenance declared for this version.
        </p>
      )}
      {remaining}
    </div>
  );
}

function HashTools() {
  useEffect(() => {
    document
      .querySelectorAll("#knowledge-overview .technical-content dd")
      .forEach((el) => {
        const text = el.textContent ?? "";
        if (
          !/^(sha256:)?[a-f0-9]{64}$/.test(text) ||
          el.querySelector("button")
        )
          return;
        el.setAttribute("data-full-hash", text);
        el.textContent = text.slice(0, 18) + "…" + text.slice(-8);
        el.setAttribute("title", text);
        const button = document.createElement("button");
        button.type = "button";
        button.className = "hash-copy";
        button.textContent = "Copy";
        button.setAttribute(
          "aria-label",
          "Copy full " +
            (el.parentElement?.querySelector("dt")?.textContent ?? "hash"),
        );
        button.onclick = async () => {
          await navigator.clipboard.writeText(text);
          button.textContent = "Copied";
          setTimeout(() => (button.textContent = "Copy"), 1600);
        };
        el.append(button);
      });
  }, []);
  return null;
}
