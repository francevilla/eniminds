import { Link, useParams, Navigate } from 'react-router-dom';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { getPost, formatDate } from '../blog';
import { CtaBanner } from '../components/ui';
import { Reveal } from '../components/motion';

export default function BlogPost() {
  const { slug } = useParams();
  const post = getPost(slug);
  if (!post) return <Navigate to="/blog" replace />;

  return (
    <>
      <section className="section dark">
        <div className="wrap" style={{ maxWidth: 820 }}>
          <p className="eyebrow" style={{ color: 'var(--lime)' }}>
            <Link to="/blog" style={{ color: 'var(--lime)' }}>Blog</Link>
            {post.tags.length > 0 ? ` · ${post.tags.join(' · ')}` : ''}
          </p>
          <h1 style={{ color: '#fff' }}>{post.title}</h1>
          <p className="lead">{post.description}</p>
          <p style={{ color: '#a9c2b6', fontSize: 14 }}>
            {formatDate(post.date)}{post.author ? ` · ${post.author}` : ''}
          </p>
        </div>
      </section>
      <section className="section">
        <div className="wrap prose-blog">
          <Reveal>
            <ReactMarkdown remarkPlugins={[remarkGfm]}>{post.body}</ReactMarkdown>
          </Reveal>
          <p style={{ marginTop: 38 }}><Link className="btn btn-outline" to="/blog">← Tutti gli articoli</Link></p>
        </div>
      </section>
      <CtaBanner
        title="Vuoi applicarlo al tuo caso?"
        text="Porta il tema in un assessment iniziale: 45 minuti per capire cosa vale la pena fare, con i tuoi numeri."
      />
    </>
  );
}
